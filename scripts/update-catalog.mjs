import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('data');
const SNAPSHOT_FILE = path.join(DATA_DIR, 'live-status.json');
const SITES_FILE = path.resolve('sites.json');
const CHANGELOG_FILE = path.resolve('CHANGELOG.md');

const isFreeOpenRouter = (m) =>
  m.pricing?.prompt === '0' &&
  m.pricing?.completion === '0' &&
  (m.id.endsWith(':free') || !(m.architecture?.output_modalities || []).some((x) => x !== 'text'));

function isRealGitHubApp(r) {
  const topics = Array.isArray(r.topics) ? r.topics.map((t) => String(t).toLowerCase()) : [];
  const hay = [r.name, r.description || '', topics.join(' ')].join(' ').toLowerCase();
  return !/\b(skill|skills|awesome|prompt|prompts|tutorial|course|guide|cheatsheet|benchmark|paper|curated|collection|sdk|library|framework|boilerplate|template|rules|mcp-server|dataset|spec|book|ebook|handbook|roadmap)\b/.test(hay);
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'HelloWorld-AI-Catalog-Updater/1.0' }
  });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.json();
}

async function checkSiteLive(site) {
  const headers = { 'User-Agent': 'Mozilla/5.0 (compatible; HelloWorld-AI-Catalog/1.0)' };
  const tryFetch = async (method) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      return await fetch(site.url, { method, redirect: 'follow', signal: controller.signal, headers });
    } finally {
      clearTimeout(timer);
    }
  };
  try {
    let res;
    try {
      res = await tryFetch('HEAD');
      if (res.status === 405 || res.status === 400 || res.status === 501) {
        res = await tryFetch('GET');
      }
    } catch {
      res = await tryFetch('GET');
    }
    // 401/403/429 typically mean the site is live but blocks automated bots.
    const alive = (res.status >= 200 && res.status < 400) || [401, 403, 429].includes(res.status);
    return {
      name: site.name,
      url: site.url,
      section: site.section || '',
      use: site.use || '',
      alive,
      status: res.status
    };
  } catch (e) {
    return {
      name: site.name,
      url: site.url,
      section: site.section || '',
      use: site.use || '',
      alive: false,
      status: e.name === 'AbortError' ? 'timeout' : (e.cause?.code || e.message || 'error')
    };
  }
}

async function checkAllSites(sites, concurrency = 6) {
  const results = [];
  for (let i = 0; i < sites.length; i += concurrency) {
    const batch = sites.slice(i, i + concurrency);
    results.push(...(await Promise.all(batch.map(checkSiteLive))));
  }
  return results;
}

async function discoverTrendingApps(existingSites) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log('Skipping Google Search discovery (set GEMINI_API_KEY to enable).');
    return [];
  }

  const existingNames = existingSites.map((s) => s.name).join(', ');
  const prompt = [
    'Search Google for popular and trending AI applications that have real user-facing apps (web app, desktop app, mobile app, IDE, or CLI — NOT raw model APIs, NOT Hugging Face Spaces, NOT blogs or news).',
    'Focus on AI chat, coding agents, image/design, video, voice/music/audio, and productivity.',
    `Return ONLY a JSON array of up to 8 notable apps that are NOT already in this list: ${existingNames}.`,
    'Each item must be: {"name":"...","url":"https://...","use":"short description","section":"one of: AI chat, research & learning | Images & design | Video | Voice, music & audio | Coding & app development | Presentations, productivity & study"}.',
    'Use official HTTPS homepage URLs only. Output raw JSON array only, no markdown.'
  ].join('\n');

  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: {
      'x-goog-api-key': apiKey,
      'Content-Type': 'application/json',
      'Api-Revision': '2026-05-20'
    },
    body: JSON.stringify({
      model: 'gemini-4-hydrogen',
      input: prompt,
      tools: [{ type: 'google_search' }]
    })
  });
  if (!res.ok) throw new Error(`Gemini discovery HTTP ${res.status}`);
  const data = await res.json();
  const outputStep = [...(data.steps || [])].reverse().find((s) => s.type === 'model_output');
  const rawText = (outputStep?.content || []).find((c) => c.type === 'text')?.text || '';
  const match = rawText.match(/\[[\s\S]*\]/);
  if (!match) return [];

  let candidates = [];
  try {
    candidates = JSON.parse(match[0]);
  } catch {
    return [];
  }

  const hostOf = (u) => {
    try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; }
  };
  const existingHosts = new Set(existingSites.map((s) => hostOf(s.url)).filter(Boolean));
  const existingLower = new Set(existingSites.map((s) => s.name.toLowerCase()));
  const validSections = new Set([
    'AI chat, research & learning',
    'Images & design',
    'Video',
    'Voice, music & audio',
    'Coding & app development',
    'Presentations, productivity & study'
  ]);

  const discovered = [];
  for (const item of candidates) {
    if (!item || typeof item.name !== 'string' || typeof item.url !== 'string' || !/^https:\/\/[^\s]+$/.test(item.url)) continue;
    const host = hostOf(item.url);
    if (!host || existingHosts.has(host) || existingLower.has(item.name.toLowerCase())) continue;
    const check = await checkSiteLive({
      name: item.name.trim(),
      url: item.url.trim(),
      use: typeof item.use === 'string' ? item.use.trim() : 'AI application',
      section: validSections.has(item.section) ? item.section : 'AI chat, research & learning'
    });
    if (!check.alive) continue;
    existingHosts.add(host);
    existingLower.add(check.name.toLowerCase());
    discovered.push({
      name: check.name,
      url: check.url,
      use: check.use,
      section: check.section
    });
  }
  return discovered;
}

async function main() {
  const errors = [];
  let prev = { updatedAt: null, openRouterFree: [], githubApps: [], sitesHealth: [] };
  if (fs.existsSync(SNAPSHOT_FILE)) {
    try {
      prev = JSON.parse(fs.readFileSync(SNAPSHOT_FILE, 'utf8'));
    } catch {
      console.warn('Warning: could not parse previous snapshot, starting fresh.');
    }
  }

  let openRouterFree = prev.openRouterFree || [];
  try {
    const orData = await fetchJson('https://openrouter.ai/api/v1/models');
    openRouterFree = (orData.data || [])
      .filter(isFreeOpenRouter)
      .map((m) => m.id)
      .sort();
  } catch (e) {
    errors.push(`OpenRouter: ${e.message}`);
  }

  const ghMap = new Map();
  const queries = [
    'llm chat ui ollama stars:>500',
    'topic:coding-agent stars:>200'
  ];
  for (const q of queries) {
    try {
      const ghData = await fetchJson(
        'https://api.github.com/search/repositories?q=' + encodeURIComponent(q) + '&sort=stars&per_page=20'
      );
      for (const r of ghData.items || []) {
        if (!isRealGitHubApp(r)) continue;
        ghMap.set(r.full_name, {
          name: r.name,
          fullName: r.full_name,
          stars: r.stargazers_count,
          url: r.homepage && /^https:\/\//.test(r.homepage) ? r.homepage : r.html_url,
          description: (r.description || '').slice(0, 120)
        });
      }
    } catch (e) {
      errors.push(`GitHub (${q}): ${e.message}`);
    }
  }

  const githubApps = ghMap.size
    ? [...ghMap.values()].sort((a, b) => b.stars - a.stars)
    : prev.githubApps || [];

  let sitesHealth = prev.sitesHealth || [];
  let newlyDiscovered = [];
  if (fs.existsSync(SITES_FILE)) {
    try {
      const sites = JSON.parse(fs.readFileSync(SITES_FILE, 'utf8'));
      if (Array.isArray(sites)) {
        try {
          newlyDiscovered = await discoverTrendingApps(sites);
          if (newlyDiscovered.length) {
            sites.push(...newlyDiscovered);
            fs.writeFileSync(SITES_FILE, JSON.stringify(sites, null, 1) + '\n');
          }
        } catch (e) {
          errors.push(`Discovery: ${e.message}`);
        }
        console.log(`Checking live status of ${sites.length} AI sites...`);
        sitesHealth = await checkAllSites(sites);
      }
    } catch (e) {
      errors.push(`sites.json: ${e.message}`);
    }
  }

  const prevOrSet = new Set(prev.openRouterFree || []);
  const nextOrSet = new Set(openRouterFree);
  const orAdded = openRouterFree.filter((id) => !prevOrSet.has(id));
  const orRemoved = [...prevOrSet].filter((id) => !nextOrSet.has(id));

  const prevGhSet = new Set((prev.githubApps || []).map((a) => a.fullName));
  const nextGhSet = new Set(githubApps.map((a) => a.fullName));
  const ghAdded = githubApps.filter((a) => !prevGhSet.has(a.fullName)).map((a) => a.fullName);
  const ghRemoved = [...prevGhSet].filter((name) => !nextGhSet.has(name));

  const deadSites = sitesHealth.filter((s) => !s.alive);
  const prevDeadSet = new Set((prev.sitesHealth || []).filter((s) => !s.alive).map((s) => s.url));
  const newlyDead = deadSites.filter((s) => !prevDeadSet.has(s.url));
  const recovered = sitesHealth.filter((s) => s.alive && prevDeadSet.has(s.url));

  const hasChanges =
    orAdded.length ||
    orRemoved.length ||
    ghAdded.length ||
    ghRemoved.length ||
    newlyDiscovered.length ||
    newlyDead.length ||
    recovered.length ||
    !prev.updatedAt;
  const today = new Date().toISOString().slice(0, 10);

  console.log(`\nDate: ${today}`);
  console.log(`OpenRouter :free models: ${openRouterFree.length} (+${orAdded.length} / -${orRemoved.length})`);
  console.log(`GitHub AI apps: ${githubApps.length} (+${ghAdded.length} / -${ghRemoved.length})`);
  console.log(`Sites live check: ${sitesHealth.length - deadSites.length}/${sitesHealth.length} alive (${deadSites.length} flagged down/unreachable)`);
  if (newlyDiscovered.length) console.log('  + Discovered via Google Search:', newlyDiscovered.map((s) => `${s.name} (${s.url})`).join(', '));
  if (orAdded.length) console.log('  + OpenRouter:', orAdded.join(', '));
  if (orRemoved.length) console.log('  - OpenRouter:', orRemoved.join(', '));
  if (ghAdded.length) console.log('  + GitHub:', ghAdded.join(', '));
  if (ghRemoved.length) console.log('  - GitHub:', ghRemoved.join(', '));
  if (deadSites.length) console.log('  ! Flagged sites:', deadSites.map((s) => `${s.name} (${s.status})`).join(', '));
  if (errors.length) console.log('Errors:', errors.join(' | '));

  if (!hasChanges) {
    console.log('No catalog changes detected.');
    return;
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(
    SNAPSHOT_FILE,
    JSON.stringify({ updatedAt: new Date().toISOString(), openRouterFree, githubApps, sitesHealth }, null, 2) + '\n'
  );

  const lines = [`## ${today}`];
  if (!prev.updatedAt) {
    lines.push(
      `- Initial snapshot: **${openRouterFree.length}** OpenRouter \`:free\` models, **${githubApps.length}** GitHub AI apps, **${sitesHealth.length - deadSites.length}/${sitesHealth.length}** AI sites verified live.`
    );
  } else {
    if (orAdded.length) lines.push(`- **OpenRouter added:** ${orAdded.map((x) => `\`${x}\``).join(', ')}`);
    if (orRemoved.length) lines.push(`- **OpenRouter removed:** ${orRemoved.map((x) => `\`${x}\``).join(', ')}`);
    if (ghAdded.length) lines.push(`- **GitHub apps added:** ${ghAdded.map((x) => `\`${x}\``).join(', ')}`);
    if (ghRemoved.length) lines.push(`- **GitHub apps removed:** ${ghRemoved.map((x) => `\`${x}\``).join(', ')}`);
  }
  if (newlyDiscovered.length) lines.push(`- **New trending AI apps discovered:** ${newlyDiscovered.map((s) => `[${s.name}](${s.url})`).join(', ')}`);
  if (newlyDead.length) lines.push(`- **Sites unreachable:** ${newlyDead.map((s) => `${s.name} (\`${s.status}\`)`).join(', ')}`);
  if (recovered.length) lines.push(`- **Sites recovered:** ${recovered.map((s) => s.name).join(', ')}`);
  lines.push('');

  const header = '# Catalog Changelog\n\nAutomatically updated by `.github/workflows/update-catalog.yml`.\n\n';
  const existing = fs.existsSync(CHANGELOG_FILE)
    ? fs.readFileSync(CHANGELOG_FILE, 'utf8').replace(/^# Catalog Changelog[\s\S]*?\n\n(?:- |## )/, (m) => (m.endsWith('## ') ? '## ' : '- '))
    : '';
  const body = existing.startsWith('## ') ? existing : '';
  fs.writeFileSync(CHANGELOG_FILE, header + lines.join('\n') + '\n' + body);

  console.log(`Updated ${SNAPSHOT_FILE} and ${CHANGELOG_FILE}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
