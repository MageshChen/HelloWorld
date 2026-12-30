const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};

function esc(x) {
  return String(x ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function msg(t) {
  const el = document.getElementById('status');
  if (el) el.textContent = t;
}

const POPULAR_APPS = [
  // Chat & Research
  { name: 'ChatGPT', provider: 'OpenAI', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'no', audio: 'yes', other: 'yes' }, otherNote: 'Voice, search, files, GPTs', access: ['App', 'CLI'], free: 'Web, Win/Mac, Mobile · Free tier', bestFor: 'All-around assistant', url: 'https://chatgpt.com' },
  { name: 'Claude', provider: 'Anthropic', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'yes', other: 'yes' }, otherNote: 'Artifacts, PDFs, voice mode', access: ['App'], free: 'Web, Win/Mac, Mobile · Free tier', bestFor: 'Writing, docs & coding', url: 'https://claude.ai' },
  { name: 'Google Gemini', provider: 'Google', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'yes', audio: 'yes', other: 'yes' }, otherNote: 'Workspace, Docs, Drive, Live', access: ['App'], free: 'Web, Mobile · Free tier', bestFor: 'Multimodal & Google apps', url: 'https://gemini.google.com' },
  { name: 'Grok', provider: 'xAI', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Live web & X search', access: ['App'], free: 'Web, Mobile · Free tier', bestFor: 'Real-time news & chat', url: 'https://grok.com' },
  { name: 'Perplexity', provider: 'Perplexity AI', caps: { chat: 'yes', code: 'no', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Cited web research', access: ['App'], free: 'Web, Desktop, Mobile · Free tier', bestFor: 'Fact-checked search', url: 'https://www.perplexity.ai' },
  { name: 'Poe', provider: 'Quora', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'yes', audio: 'yes', other: 'yes' }, otherNote: 'Multi-model hub', access: ['App'], free: 'Web, Desktop, Mobile · Daily credits', bestFor: 'Try many models in one app', url: 'https://poe.com' },
  { name: 'Qwen Chat', provider: 'Alibaba', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'yes', audio: 'no', other: 'yes' }, otherNote: 'Artifacts, web search', access: ['App', 'Local'], free: 'Web, Mobile · Free', bestFor: 'Multilingual & coding chat', url: 'https://chat.qwen.ai' },
  { name: 'DeepSeek', provider: 'DeepSeek', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Reasoning & web search', access: ['App', 'Local'], free: 'Web, Mobile · Free', bestFor: 'Logic, math & code', url: 'https://chat.deepseek.com' },
  { name: 'Meta AI', provider: 'Meta', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'WhatsApp, Instagram, Web', access: ['App'], free: 'Web & messaging apps · Free', bestFor: 'Everyday quick chat', url: 'https://www.meta.ai' },
  { name: 'Microsoft Copilot', provider: 'Microsoft', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'no', audio: 'yes', other: 'yes' }, otherNote: 'Voice, web search, Windows', access: ['App'], free: 'Web, Win/Mac, Mobile · Free', bestFor: 'Windows & Office help', url: 'https://copilot.microsoft.com' },
  { name: 'Mistral Le Chat', provider: 'Mistral AI', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Web search, canvas', access: ['App'], free: 'Web, Mobile · Free tier', bestFor: 'Fast EU-hosted assistant', url: 'https://chat.mistral.ai' },
  { name: 'NotebookLM', provider: 'Google', caps: { chat: 'yes', code: 'no', image: 'no', video: 'no', audio: 'yes', other: 'yes' }, otherNote: 'Audio overviews, PDFs', access: ['App'], free: 'Web · Free tier', bestFor: 'Study & source research', url: 'https://notebooklm.google.com' },
  { name: 'Arena AI', provider: 'Arena AI', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'yes', audio: 'no', other: 'yes' }, otherNote: 'Compare models & leaderboard', access: ['App'], free: 'Web · Free', bestFor: 'Test & rank frontier AI models', url: 'https://arena.ai/' },
  { name: 'Duck.ai', provider: 'DuckDuckGo', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'no' }, otherNote: 'Private multi-model chat', access: ['App'], free: 'Web · Free', bestFor: 'Privacy-first chat', url: 'https://duck.ai' },
  // Coding IDEs, Extensions & CLI
  { name: 'Cursor', provider: 'Anysphere', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Repo agent, tab complete', access: ['IDE'], free: 'Win/Mac/Linux · Free hobby tier', bestFor: 'AI-native code editor', url: 'https://cursor.com' },
  { name: 'Windsurf', provider: 'Windsurf / Cognition', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Cascade workspace flows', access: ['IDE'], free: 'Win/Mac/Linux · Free tier', bestFor: 'Flow-based IDE coding', url: 'https://windsurf.com' },
  { name: 'GitHub Copilot', provider: 'GitHub', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'VS Code, JetBrains, PRs', access: ['IDE', 'CLI', 'App'], free: 'Extension · Free tier', bestFor: 'Autocomplete & PR reviews', url: 'https://github.com/features/copilot' },
  { name: 'Google Antigravity', provider: 'Google', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Agentic IDE, browser, tools', access: ['App', 'IDE', 'CLI'], free: 'Desktop IDE · Free tier', bestFor: 'Agentic dev workspace', url: 'https://antigravity.google' },
  { name: 'OpenCode', provider: 'Open Source', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'BYOK: OpenRouter, Ollama', access: ['CLI', 'App', 'Local'], free: 'Terminal/Desktop · Open source', bestFor: 'Open-source coding agent', url: 'https://opencode.ai' },
  { name: 'Claude Code', provider: 'Anthropic', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Hooks, MCP, git workflows', access: ['CLI', 'IDE'], free: 'Terminal CLI · Paid / API', bestFor: 'Large codebase refactors', url: 'https://claude.ai/code' },
  { name: 'OpenAI Codex CLI', provider: 'OpenAI', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Sandboxed coding agent', access: ['CLI', 'App'], free: 'Terminal CLI · Open source', bestFor: 'Autonomous terminal coding', url: 'https://github.com/openai/codex' },
  { name: 'Cline', provider: 'Open Source', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'BYOK: OpenRouter, local', access: ['IDE', 'Local'], free: 'VS Code ext · Open source', bestFor: 'Bring-your-own-key agent', url: 'https://github.com/cline/cline' },
  { name: 'Roo Code', provider: 'Open Source', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Custom modes, BYOK', access: ['IDE', 'Local'], free: 'VS Code ext · Open source', bestFor: 'Customizable IDE agent', url: 'https://github.com/RooCodeInc/Roo-Code' },
  { name: 'Aider', provider: 'Open Source', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Git-integrated pair coder', access: ['CLI', 'Local'], free: 'Terminal CLI · Open source', bestFor: 'Git-first terminal coding', url: 'https://aider.chat' },
  { name: 'Google AI Studio', provider: 'Google', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'yes', audio: 'yes', other: 'yes' }, otherNote: 'Prompting, API keys, build', access: ['App', 'API'], free: 'Web studio · Free tier', bestFor: 'Prototyping & Gemini API', url: 'https://aistudio.google.com' },
  // Image & Design
  { name: 'Canva', provider: 'Canva', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'yes' }, otherNote: 'Posters, Magic Media, slides', access: ['App'], free: 'Web, Desktop, Mobile · Free tier', bestFor: 'Graphic design & layouts', url: 'https://www.canva.com' },
  { name: 'Adobe Firefly', provider: 'Adobe', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'Generative fill, vectors', access: ['App'], free: 'Web · Free monthly credits', bestFor: 'Commercial-safe images', url: 'https://firefly.adobe.com' },
  { name: 'Leonardo.Ai', provider: 'Leonardo', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'Daily tokens, upscaling', access: ['App', 'API'], free: 'Web, Mobile · Daily free tokens', bestFor: 'Concept art & game assets', url: 'https://leonardo.ai' },
  { name: 'Ideogram', provider: 'Ideogram', caps: { chat: 'no', code: 'no', image: 'yes', video: 'no', audio: 'no', other: 'no' }, otherNote: 'Sharp text in images', access: ['App'], free: 'Web · Free credit tier', bestFor: 'Posters & typography art', url: 'https://ideogram.ai' },
  { name: 'Krea', provider: 'Krea', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'Image gen & enhancement', access: ['App'], free: 'Web · Free daily tier', bestFor: 'Real-time image editing', url: 'https://krea.ai' },
  { name: 'Recraft', provider: 'Recraft', caps: { chat: 'no', code: 'no', image: 'yes', video: 'no', audio: 'no', other: 'no' }, otherNote: 'Vectors & illustrations', access: ['App'], free: 'Web · Free daily credits', bestFor: 'SVG & brand graphics', url: 'https://recraft.ai' },
  { name: 'Microsoft Designer', provider: 'Microsoft', caps: { chat: 'no', code: 'no', image: 'yes', video: 'no', audio: 'no', other: 'no' }, otherNote: 'Social graphics & images', access: ['App'], free: 'Web, Mobile · Free tier', bestFor: 'Quick graphic design', url: 'https://designer.microsoft.com' },
  // Video
  { name: 'CapCut', provider: 'ByteDance', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'yes', other: 'no' }, otherNote: 'Auto captions, TTS, editing', access: ['App'], free: 'Desktop, Web, Mobile · Free', bestFor: 'Short-form video editing', url: 'https://www.capcut.com' },
  { name: 'Pika', provider: 'Pika Labs', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'Animate images & short videos', access: ['App'], free: 'Web, Mobile · Free credits', bestFor: 'Creative short AI videos', url: 'https://pika.art' },
  { name: 'Kling AI', provider: 'Kuaishou', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'Text/image to video', access: ['App'], free: 'Web, Mobile · Free credits', bestFor: 'Cinematic AI motion', url: 'https://klingai.com' },
  { name: 'Runway', provider: 'Runway', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'Gen-3/Gen-4 video studio', access: ['App'], free: 'Web · Limited free trial', bestFor: 'Pro AI video testing', url: 'https://runwayml.com' },
  { name: 'Luma Dream Machine', provider: 'Luma Labs', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'Image animation & camera', access: ['App'], free: 'Web, Mobile · Limited free', bestFor: 'Animating stills', url: 'https://lumalabs.ai' },
  { name: 'PixVerse', provider: 'PixVerse', caps: { chat: 'no', code: 'no', image: 'yes', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'Video effects & animation', access: ['App'], free: 'Web, Mobile · Free credits', bestFor: 'Stylized AI clips', url: 'https://pixverse.ai' },
  { name: 'InVideo AI', provider: 'InVideo', caps: { chat: 'no', code: 'no', image: 'no', video: 'yes', audio: 'yes', other: 'no' }, otherNote: 'Script to video', access: ['App'], free: 'Web, Mobile · Free tier', bestFor: 'Faceless video creation', url: 'https://invideo.io' },
  { name: 'HeyGen', provider: 'HeyGen', caps: { chat: 'no', code: 'no', image: 'no', video: 'yes', audio: 'yes', other: 'no' }, otherNote: 'Talking avatars & dubbing', access: ['App'], free: 'Web · Free tier', bestFor: 'AI presenter videos', url: 'https://heygen.com' },
  { name: 'Descript', provider: 'Descript', caps: { chat: 'no', code: 'no', image: 'no', video: 'yes', audio: 'yes', other: 'yes' }, otherNote: 'Edit video via transcript', access: ['App'], free: 'Desktop, Web · Free tier', bestFor: 'Podcast & video editing', url: 'https://descript.com' },
  { name: 'Google Flow', provider: 'Google', caps: { chat: 'no', code: 'no', image: 'no', video: 'yes', audio: 'no', other: 'no' }, otherNote: 'AI filmmaking studio', access: ['App'], free: 'Web · Limited free tier', bestFor: 'AI short filmmaking', url: 'https://labs.google/flow' },
  // Voice, Music & Audio
  { name: 'ElevenLabs', provider: 'ElevenLabs', caps: { chat: 'no', code: 'no', image: 'no', video: 'no', audio: 'yes', other: 'no' }, otherNote: 'TTS, dubbing, voice clone', access: ['App', 'API'], free: 'Web, Mobile · Free tier', bestFor: 'Realistic voiceovers', url: 'https://elevenlabs.io' },
  { name: 'Suno', provider: 'Suno', caps: { chat: 'no', code: 'no', image: 'no', video: 'no', audio: 'yes', other: 'no' }, otherNote: 'Full songs with vocals', access: ['App'], free: 'Web, Mobile · Daily credits', bestFor: 'Original AI music', url: 'https://suno.com' },
  { name: 'Udio', provider: 'Udio', caps: { chat: 'no', code: 'no', image: 'no', video: 'no', audio: 'yes', other: 'no' }, otherNote: 'High-fidelity music studio', access: ['App'], free: 'Web · Free tier', bestFor: 'Vocal & genre tracks', url: 'https://www.udio.com' },
  { name: 'Otter.ai', provider: 'Otter.ai', caps: { chat: 'yes', code: 'no', image: 'no', video: 'no', audio: 'yes', other: 'yes' }, otherNote: 'Meeting bots & summaries', access: ['App'], free: 'Web, Mobile · Free tier', bestFor: 'Live meeting notes', url: 'https://otter.ai' },
  { name: 'Adobe Podcast', provider: 'Adobe', caps: { chat: 'no', code: 'no', image: 'no', video: 'no', audio: 'yes', other: 'no' }, otherNote: 'Voice enhance & cleanup', access: ['App'], free: 'Web · Free tier', bestFor: 'Clean up voice audio', url: 'https://podcast.adobe.com' },
  { name: 'TTSMaker', provider: 'TTSMaker', caps: { chat: 'no', code: 'no', image: 'no', video: 'no', audio: 'yes', other: 'no' }, otherNote: 'Free text to speech', access: ['App'], free: 'Web · Free', bestFor: 'Quick voiceover TTS', url: 'https://ttsmaker.com' },
  { name: 'Vibe', provider: 'Open Source', caps: { chat: 'no', code: 'no', image: 'no', video: 'no', audio: 'yes', other: 'no' }, otherNote: 'Offline Whisper desktop app', access: ['App', 'Local'], free: 'Win/Mac/Linux · Open source', bestFor: 'Offline transcription', url: 'https://github.com/thewh1teagle/vibe' },
  // Productivity & Presentations
  { name: 'Gamma', provider: 'Gamma', caps: { chat: 'no', code: 'no', image: 'yes', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Presentations & decks', access: ['App'], free: 'Web · Free tier', bestFor: 'Slide deck creation', url: 'https://gamma.app' },
  { name: 'Napkin AI', provider: 'Napkin AI', caps: { chat: 'no', code: 'no', image: 'yes', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Text to visual diagrams', access: ['App'], free: 'Web · Free tier', bestFor: 'Explainer visuals', url: 'https://napkin.ai' },
  { name: 'DeepL', provider: 'DeepL', caps: { chat: 'no', code: 'no', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Translation & writing', access: ['App'], free: 'Web, Desktop, Mobile · Free', bestFor: 'Accurate translation', url: 'https://deepl.com' },
  // Local Model Clients
  { name: 'Ollama', provider: 'Ollama', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Local LLM runner + API', access: ['App', 'CLI', 'API', 'Local'], free: 'Win/Mac/Linux · Free', bestFor: 'Run models offline', url: 'https://ollama.com' },
  { name: 'LM Studio', provider: 'Element Labs', caps: { chat: 'yes', code: 'yes', image: 'no', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'GUI + local OpenAI server', access: ['App', 'API', 'Local'], free: 'Win/Mac/Linux · Free', bestFor: 'Easy local model GUI', url: 'https://lmstudio.ai' },
  { name: 'Open WebUI', provider: 'Open Source', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'no', audio: 'yes', other: 'yes' }, otherNote: 'Connects Ollama & OpenRouter', access: ['App', 'Local'], free: 'Self-hosted · Open source', bestFor: 'ChatGPT-like local UI', url: 'https://github.com/open-webui/open-webui' },
  { name: 'LibreChat', provider: 'Open Source', caps: { chat: 'yes', code: 'yes', image: 'yes', video: 'no', audio: 'no', other: 'yes' }, otherNote: 'Multi-provider chat client', access: ['App', 'Local'], free: 'Self-hosted · Open source', bestFor: 'Unified AI chat client', url: 'https://github.com/danny-avila/LibreChat' }
].map((t, i) => ({
  ...t,
  id: 'pop-' + i,
  source: 'popular',
  sourceLabel: 'Popular App',
  likes: 0
}));

let uiApps = [];
let codingApps = [];
let loadErrors = [];
const allCatalog = () => {
  const seen = new Set();
  return [...POPULAR_APPS, ...uiApps, ...codingApps].filter(t => {
    const key = t.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

function isRealGitHubApp(r) {
  const topics = Array.isArray(r.topics) ? r.topics.map(t => String(t).toLowerCase()) : [];
  const hay = [r.name, r.description || '', topics.join(' ')].join(' ').toLowerCase();
  return !/\b(skill|skills|awesome|prompt|prompts|tutorial|course|guide|cheatsheet|benchmark|paper|curated|collection|sdk|library|framework|boilerplate|template|rules|mcp-server|dataset|spec|book|ebook|handbook|roadmap)\b/.test(hay);
}

function fromGitHubApp(r, category, label) {
  const topics = Array.isArray(r.topics) ? r.topics.map(t => String(t).toLowerCase()) : [];
  const hay = [r.name, r.description || '', topics.join(' ')].join(' ').toLowerCase();
  const has = re => re.test(hay);
  const access = [];
  if (has(/\b(web\s*ui|webui|gui|desktop\s*app|chat\s*app|electron|tauri|web\s*client|chat\s*client|browser\s*app)\b/)) access.push('App');
  if (has(/\b(vscode|vs code|ide|editor|neovim|cursor|jetbrains)\b/)) access.push('IDE');
  if (has(/\b(cli|terminal|command[- ]line|shell|tui)\b/)) access.push('CLI');
  if (has(/\b(ollama|local|self[- ]host|docker|offline)\b/)) access.push('Local');
  if (has(/\b(api|server|gateway|proxy)\b/)) access.push('API');
  if (!access.length) access.push(category === 'coding' ? 'CLI' : 'Local');
  return {
    id: 'gh-' + r.id,
    source: category,
    sourceLabel: label,
    name: r.name,
    provider: (r.owner?.login || 'GitHub') + ' · Open Source',
    caps: {
      chat: has(/\b(chat|assistant|llm|conversation|chatbot|webui)\b/) ? 'yes' : 'no',
      code: has(/\b(code|coder|coding|ide|dev|program|swe)\b/) ? 'yes' : 'no',
      image: has(/\b(image|vision|flux|diffusion|draw|photo)\b/) ? 'yes' : 'no',
      video: has(/\b(video|animate|sora|motion)\b/) ? 'yes' : 'no',
      audio: has(/\b(audio|voice|tts|speech|whisper|music)\b/) ? 'yes' : 'no',
      other: has(/\b(agent|rag|mcp|pdf|doc|search|browser|workflow)\b/) ? 'yes' : 'no'
    },
    otherNote: (r.description || '').slice(0, 72) || (r.language || 'Open-source tool'),
    likes: Number(r.stargazers_count) || 0,
    bestFor: r.language ? r.language + ' repo' : 'Connects to models',
    access,
    free: 'Open source (GitHub)',
    url: r.homepage && /^https:\/\//.test(r.homepage) ? r.homepage : r.html_url
  };
}

const tbody = document.getElementById('tbody');
const searchEl = document.getElementById('search');
const countEl = document.getElementById('count');

const activeCaps = new Set();
const activeAccess = new Set();
let sortKey = null;
let sortDir = 'desc';

document.querySelectorAll('th.sortable:not(.or-sort)').forEach(th => {
  th.addEventListener('click', () => {
    const key = th.dataset.sort;
    if (sortKey === key) {
      sortDir = sortDir === 'desc' ? 'asc' : 'desc';
    } else {
      sortKey = key;
      sortDir = key === 'rating' ? 'desc' : 'asc';
    }
    render();
  });
});

document.querySelectorAll('.chip:not(.access-chip)').forEach(btn => {
  btn.addEventListener('click', () => {
    const cap = btn.dataset.cap;
    if (activeCaps.has(cap)) {
      activeCaps.delete(cap);
      btn.classList.remove('active');
    } else {
      activeCaps.add(cap);
      btn.classList.add('active');
    }
    render();
  });
});

document.querySelectorAll('.access-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    const acc = btn.dataset.access;
    if (activeAccess.has(acc)) {
      activeAccess.delete(acc);
      btn.classList.remove('active');
    } else {
      activeAccess.add(acc);
      btn.classList.add('active');
    }
    render();
  });
});

function mark(val) {
  if (val === 'yes') return `<span class="yes">✓</span>`;
  if (val === 'partial') return `<span class="partial">~</span>`;
  return `<span class="no">—</span>`;
}

function updateStatus() {
  const total = allCatalog().length;
  const ghCount = Math.max(0, total - POPULAR_APPS.length);
  let text = `${POPULAR_APPS.length} researched AI apps`;
  if (ghCount) text += ` + ${ghCount} more live from GitHub`;
  text += ` (${total} unique apps total).`;
  if (loadErrors.length) text += ' Errors: ' + loadErrors.join('; ');
  msg(text);
}

function render() {
  const TOOLS = allCatalog();
  const q = searchEl.value.trim().toLowerCase();

  const filtered = TOOLS.filter(t => {
    const text = [t.name, t.provider, t.otherNote, t.free, t.access.join(' '), t.bestFor, t.sourceLabel].join(' ').toLowerCase();
    if (q && !text.includes(q)) return false;
    for (const cap of activeCaps) {
      if (t.caps[cap] !== 'yes') return false;
    }
    for (const acc of activeAccess) {
      if (!t.access.includes(acc)) return false;
    }
    return true;
  });

  if (sortKey) {
    const capRank = { yes: 2, partial: 1, no: 0 };
    filtered.sort((a, b) => {
      let va, vb;
      if (sortKey === 'rating') {
        va = a.likes;
        vb = b.likes;
      } else if (['chat', 'code', 'image', 'video', 'audio', 'other'].includes(sortKey)) {
        va = capRank[a.caps[sortKey]];
        vb = capRank[b.caps[sortKey]];
      } else if (sortKey === 'access') {
        va = a.access.join(', ').toLowerCase();
        vb = b.access.join(', ').toLowerCase();
      } else if (sortKey === 'free') {
        va = a.free.toLowerCase();
        vb = b.free.toLowerCase();
      } else if (sortKey === 'name') {
        va = a.name.toLowerCase();
        vb = b.name.toLowerCase();
      }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  document.querySelectorAll('.sort-ind').forEach(el => { el.textContent = ''; });
  if (sortKey) {
    const ind = document.getElementById('sort-' + sortKey);
    if (ind) ind.textContent = sortDir === 'asc' ? '▲' : '▼';
  }

  countEl.textContent = `Showing ${filtered.length} of ${TOOLS.length} real AI apps & clients`;
  document.getElementById('stats').innerHTML = [
    ['Total apps', TOOLS.length],
    ['Popular apps', POPULAR_APPS.length],
    ['Live GitHub', Math.max(0, TOOLS.length - POPULAR_APPS.length)],
    ['IDE / CLI', TOOLS.filter(t => t.access.includes('IDE') || t.access.includes('CLI')).length],
    ['Local', TOOLS.filter(t => t.access.includes('Local')).length]
  ].map(([k, v]) => `<div class="stat"><strong>${v}</strong>${k}</div>`).join('');

  tbody.innerHTML = filtered.map(t => `
    <tr>
      <td>
        <div class="model-name">${esc(t.name)}</div>
        <div class="provider">${esc(t.provider)}</div>
      </td>
      <td class="center">${mark(t.caps.chat)}</td>
      <td class="center">${mark(t.caps.code)}</td>
      <td class="center">${mark(t.caps.image)}</td>
      <td class="center">${mark(t.caps.video)}</td>
      <td class="center">${mark(t.caps.audio)}</td>
      <td class="center" title="${esc(t.otherNote)}">${mark(t.caps.other)}<div class="provider">${esc(t.otherNote)}</div></td>
      <td>
        <div class="rating"><span class="badge-live">${esc(t.sourceLabel)}</span>${t.likes ? ' ♥ ' + esc(t.likes.toLocaleString()) : ''}</div>
        <div class="best-for">${esc(t.bestFor)}</div>
      </td>
      <td>${t.access.map(a => `<span class="iface">${esc(a)}</span>`).join('')}</td>
      <td>${esc(t.free)}</td>
      <td><a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a></td>
    </tr>
  `).join('') || `<tr><td colspan="11" style="text-align:center;color:var(--muted);padding:18px;">No matching live tools or models found.</td></tr>`;
}

searchEl.addEventListener('input', render);

render();

const live = document.getElementById('live');
const link = r => /^https?:\/\//.test(r.url) ? `<a style="white-space:normal" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>` : esc(r.title);
const list = a => a.length ? '<ul style="margin-left:18px">' + a.map(x => `<li>${x}</li>`).join('') + '</ul>' : '<p>None</p>';
async function get(u) { const r = await fetch(u); if (!r.ok) throw Error('HTTP ' + r.status); return r.json(); }
const item = (title, url, info) => ({ title, url, info });
const free = async () => (await get('https://openrouter.ai/api/v1/models')).data.filter(isFree);
const sources = {
  'OpenRouter free models': async q => (await free()).filter(m => q.toLowerCase().split(/\s+/).every(w => m.id.toLowerCase().includes(w))).slice(0, 15).map(m => item(m.id, 'https://openrouter.ai/' + m.id, 'context ' + m.context_length)),
  'Hugging Face': async q => (await get('https://huggingface.co/api/models?sort=downloads&limit=10&search=' + encodeURIComponent(q))).map(m => item(m.id, 'https://huggingface.co/' + m.id, (m.downloads || 0).toLocaleString() + ' downloads')),
  'GitHub': async q => (await get('https://api.github.com/search/repositories?sort=stars&per_page=10&q=' + encodeURIComponent(q))).items.map(r => item(r.full_name, r.html_url, r.stargazers_count.toLocaleString() + ' stars - ' + (r.description || ''))),
  'Hacker News (latest)': async q => (await get('https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=10&query=' + encodeURIComponent(q))).hits.map(h => item(h.title, h.url || 'https://news.ycombinator.com/item?id=' + h.objectID, h.created_at.slice(0, 10)))
};
async function search(q) {
  const out = await Promise.all(Object.entries(sources).map(async ([n, f]) => { try { return [n, { results: await f(q) }]; } catch (e) { return [n, { error: e.message }]; } }));
  return Object.fromEntries(out);
}
async function changes() {
  const now = (await free()).map(m => m.id).sort();
  let old = null; try { old = JSON.parse(store.get('freeSnap')); } catch {}
  const since = new Date().toLocaleString();
  store.set('freeSnap', JSON.stringify({ since, models: now }));
  return { total: now.length, since: old?.since, added: old ? now.filter(x => !old.models.includes(x)) : [], removed: old ? old.models.filter(x => !now.includes(x)) : [] };
}
async function api(job, show) {
  live.textContent = 'Loading...';
  try { live.innerHTML = show(await job()); } catch (e) { live.textContent = 'Failed: ' + e.message; }
}
document.getElementById('web').addEventListener('submit', e => {
  e.preventDefault();
  api(() => search(document.getElementById('webq').value.trim()), d => Object.entries(d).map(([n, v]) => `<h3>${esc(n)}</h3>` + (v.error ? `<p>${esc(v.error)}</p>` : list(v.results.map(r => link(r) + ' <span class="provider">' + esc(r.info) + '</span>')))).join(''));
});
document.getElementById('chg').onclick = () => api(changes, d => `<p>${d.total} free OpenRouter models. ${d.since ? 'Changes since ' + esc(d.since) : 'First check saved; run again later to see changes.'}</p>` + (d.since ? '<h3>Added</h3>' + list(d.added.map(esc)) + '<h3>Removed</h3>' + list(d.removed.map(esc)) : ''));

let orModels = [];
// Media generators can charge per item while token prices show 0, so require the :free tag for them.
const isFree = m => m.pricing?.prompt === '0' && m.pricing?.completion === '0' && (m.id.endsWith(':free') || !(m.architecture?.output_modalities || []).some(x => x !== 'text'));
function canDo(m) {
  const i = m.architecture?.input_modalities || [], o = m.architecture?.output_modalities || [], p = m.supported_parameters || [];
  return [[o.includes('text'), 'Chat / text'], [i.includes('image'), 'Reads images'], [i.includes('file'), 'Reads files'], [i.includes('audio'), 'Hears audio'], [i.includes('video'), 'Watches video'], [o.includes('image'), 'Makes images'], [o.includes('audio') || o.includes('speech'), 'Makes audio'], [p.includes('tools'), 'Uses tools'], [p.includes('reasoning'), 'Reasoning']].filter(x => x[0]).map(x => x[1]);
}
const price = v => v == null || Number(v) < 0 ? 'varies' : '$' + Number((v * 1e6).toFixed(3));
let orKey = null, orDir = 1;
const orVal = { name: m => (m.name || m.id).toLowerCase(), context: m => m.context_length || 0, price: m => { const v = Number(m.pricing?.prompt); return isFree(m) ? 0 : v > 0 ? v : Infinity; } };
document.querySelectorAll('.or-sort').forEach(th => th.addEventListener('click', () => {
  const k = th.dataset.or; orDir = orKey === k ? -orDir : (k === 'context' ? -1 : 1); orKey = k; orRender();
}));
function getIt(m) {
  const a = (u, t) => `<a class="iface" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`;
  const text = (m.architecture?.output_modalities || ['text']).includes('text');
  return (text ? a('https://openrouter.ai/chat?models=' + encodeURIComponent(m.id), 'Web chat') : '') + a('https://openrouter.ai/' + m.id + '/api', 'API / CLI') + (m.hugging_face_id ? a('https://huggingface.co/' + m.hugging_face_id, 'Download (local)') : '');
}
function orRender() {
  const words = document.getElementById('orq').value.toLowerCase().split(/\s+/), only = document.getElementById('orfree').checked, cap = document.getElementById('orcap').value;
  const rows = orModels.filter(m => (!only || isFree(m)) && (!cap || canDo(m).includes(cap)) && words.every(w => (m.id + ' ' + m.name).toLowerCase().includes(w)));
  if (orKey) rows.sort((a, b) => { const x = orVal[orKey](a), y = orVal[orKey](b); return x < y ? -orDir : x > y ? orDir : 0; });
  document.getElementById('orcount').textContent = rows.length + ' of ' + orModels.length + ' models (' + orModels.filter(isFree).length + ' free)';
  document.getElementById('orbody').innerHTML = rows.map(m => `<tr><td><a style="white-space:normal" href="https://openrouter.ai/${esc(m.id)}" target="_blank" rel="noopener noreferrer">${esc(m.name || m.id)}</a></td><td>${canDo(m).map(c => `<span class="iface">${c}</span>`).join('')}</td><td>${esc(m.context_length?.toLocaleString() || '?')}</td><td>${isFree(m) ? '<span class="yes">Free</span>' : esc(m.pricing?.prompt === '0' && m.pricing?.completion === '0' ? 'Check model page' : price(m.pricing?.prompt) + ' / ' + price(m.pricing?.completion))}</td><td>${getIt(m)}</td></tr>`).join('');
}
document.getElementById('orq').addEventListener('input', orRender);
document.getElementById('orfree').addEventListener('change', orRender);
document.getElementById('orcap').addEventListener('change', orRender);

function renderPromos() {
  const box = document.getElementById('promoLive');
  if (!box) return;
  const freeModels = orModels.filter(isFree);
  let old = null;
  try { old = JSON.parse(store.get('promoSnap')); } catch {}
  const nowIds = freeModels.map(m => m.id).sort();
  const added = old?.models ? nowIds.filter(id => !old.models.includes(id)) : [];
  if (nowIds.length) {
    store.set('promoSnap', JSON.stringify({ since: new Date().toLocaleString(), models: nowIds }));
  }
  box.innerHTML = freeModels.length
    ? `<h3>OpenRouter rotating :free models (${freeModels.length} live${added.length ? `, ${added.length} new since last visit` : ''})</h3>` +
      list(freeModels.map(m => `<a style="white-space:normal" href="https://openrouter.ai/${esc(m.id)}" target="_blank" rel="noopener noreferrer">${esc(m.name || m.id)}</a>` + (added.includes(m.id) ? ' <span class="badge-live">NEW</span>' : '')))
    : `<p class="provider">Waiting for OpenRouter free models...</p>`;
}

function loadPromos() {
  const box = document.getElementById('promoLive');
  if (box) box.textContent = 'Refreshing live OpenRouter :free offers...';
  fetch('https://openrouter.ai/api/v1/models')
    .then(r => { if (!r.ok) throw Error('HTTP ' + r.status); return r.json(); })
    .then(d => {
      orModels = d.data.sort((a, b) => isFree(b) - isFree(a) || a.id.localeCompare(b.id));
      orRender();
      renderPromos();
    })
    .catch(e => {
      if (box) box.textContent = 'Failed to load OpenRouter free offers: ' + e.message;
    });
}
document.getElementById('refreshPromos').addEventListener('click', loadPromos);

function loadAllLive() {
  loadErrors = [];
  msg('Refreshing live AI apps from GitHub and OpenRouter models...');

  fetch('https://openrouter.ai/api/v1/models')
    .then(r => { if (!r.ok) throw Error('HTTP ' + r.status); return r.json(); })
    .then(d => {
      orModels = d.data.sort((a, b) => isFree(b) - isFree(a) || a.id.localeCompare(b.id));
      orRender();
      renderPromos();
    })
    .catch(e => {
      document.getElementById('orcount').textContent = 'Could not load OpenRouter: ' + e.message;
    });

  fetch('https://api.github.com/search/repositories?q=' + encodeURIComponent('llm chat ui ollama stars:>500') + '&sort=stars&per_page=20')
    .then(r => { if (!r.ok) throw Error('HTTP ' + r.status + (r.status === 403 ? ' (GitHub rate limit)' : '')); return r.json(); })
    .then(d => {
      uiApps = Array.isArray(d.items) ? d.items.filter(isRealGitHubApp).map(r => fromGitHubApp(r, 'ui', 'Chat UI')) : [];
      updateStatus();
      render();
    })
    .catch(e => {
      loadErrors.push('Chat UIs: ' + e.message);
      updateStatus();
    });

  fetch('https://api.github.com/search/repositories?q=' + encodeURIComponent('topic:coding-agent stars:>200') + '&sort=stars&per_page=20')
    .then(r => { if (!r.ok) throw Error('HTTP ' + r.status + (r.status === 403 ? ' (GitHub rate limit)' : '')); return r.json(); })
    .then(d => {
      codingApps = Array.isArray(d.items) ? d.items.filter(isRealGitHubApp).map(r => fromGitHubApp(r, 'coding', 'Coding Repo')) : [];
      updateStatus();
      render();
    })
    .catch(e => {
      loadErrors.push('Coding Agents: ' + e.message);
      updateStatus();
    });
}

document.getElementById('refreshLive').addEventListener('click', loadAllLive);
loadAllLive();

// Minimise sections and remember it on this device
let boxState = {};
try { boxState = JSON.parse(store.get('boxState')) || {}; } catch {}
const boxName = d => d.querySelector('summary').textContent;
function restoreBoxes() { document.querySelectorAll('details.box').forEach(d => { if (boxName(d) in boxState) d.open = boxState[boxName(d)]; }); }
document.addEventListener('toggle', e => { if (!e.target.matches?.('details.box')) return; boxState[boxName(e.target)] = e.target.open; store.set('boxState', JSON.stringify(boxState)); }, true);
const setBoxes = o => document.querySelectorAll('details.box').forEach(d => d.open = o);
document.getElementById('minall').addEventListener('click', () => setBoxes(false));
document.getElementById('openall').addEventListener('click', () => setBoxes(true));
restoreBoxes();
