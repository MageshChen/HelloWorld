
    const TOOLS = [
      {
        name: "Google Antigravity & Gemini CLI",
        provider: "Google · Global",
        caps: { chat: "yes", code: "yes", image: "yes", video: "partial", audio: "partial", other: "yes" },
        otherNote: "Agents, PDFs, browser",
        rating: "4.7/5",
        bestFor: "All-in-one dev agent",
        access: ["App", "IDE", "CLI"],
        free: "Free personal tier",
        reset: "Daily / Rolling",
        resetGroup: "Daily",
        url: "https://antigravity.google"
      },
      {
        name: "Google AI Studio (Gemini API)",
        provider: "Google · Global",
        caps: { chat: "yes", code: "yes", image: "yes", video: "yes", audio: "yes", other: "yes" },
        otherNote: "Docs, structured JSON",
        rating: "4.6/5",
        bestFor: "Multimodal free API",
        access: ["App", "API"],
        free: "Free RPM/RPD limits",
        reset: "Min / Daily",
        resetGroup: "Daily",
        url: "https://aistudio.google.com"
      },
      {
        name: "GitHub Copilot Free",
        provider: "GitHub · Global",
        caps: { chat: "yes", code: "yes", image: "no", video: "no", audio: "no", other: "partial" },
        otherNote: "PR & IDE context",
        rating: "4.3/5",
        bestFor: "VS Code autocomplete",
        access: ["IDE", "CLI", "App"],
        free: "Monthly completions/chats",
        reset: "Monthly",
        resetGroup: "Monthly",
        url: "https://github.com/features/copilot"
      },
      {
        name: "Cursor Free (Hobby)",
        provider: "Anysphere · Global",
        caps: { chat: "yes", code: "yes", image: "no", video: "no", audio: "no", other: "partial" },
        otherNote: "Repo agent",
        rating: "4.5/5",
        bestFor: "Multi-file IDE coding",
        access: ["IDE"],
        free: "Limited agent/tab quota",
        reset: "Monthly",
        resetGroup: "Monthly",
        url: "https://cursor.com"
      },
      {
        name: "Windsurf Free",
        provider: "Windsurf · Global",
        caps: { chat: "yes", code: "yes", image: "no", video: "no", audio: "no", other: "partial" },
        otherNote: "Cascade agent",
        rating: "4.3/5",
        bestFor: "Smooth IDE flow",
        access: ["IDE"],
        free: "Limited prompt credits",
        reset: "Monthly",
        resetGroup: "Monthly",
        url: "https://windsurf.com"
      },
      {
        name: "OpenRouter (:free models)",
        provider: "OpenRouter · Global",
        caps: { chat: "yes", code: "yes", image: "partial", video: "no", audio: "no", other: "partial" },
        otherNote: "Multi-model router",
        rating: "4.4/5",
        bestFor: "Trying many free APIs",
        access: ["API", "CLI"],
        free: "Free rotating models",
        reset: "Min / Daily",
        resetGroup: "Daily",
        url: "https://openrouter.ai/models?max_price=0"
      },
      {
        name: "Groq Free API",
        provider: "Groq · Global",
        caps: { chat: "yes", code: "yes", image: "partial", video: "no", audio: "yes", other: "partial" },
        otherNote: "Whisper STT, fast LLM",
        rating: "4.5/5",
        bestFor: "Fastest free inference",
        access: ["API", "App"],
        free: "Fast free rate limits",
        reset: "Min / Daily",
        resetGroup: "Daily",
        url: "https://console.groq.com"
      },
      {
        name: "Ollama (Local)",
        provider: "Ollama · Local",
        caps: { chat: "yes", code: "yes", image: "partial", video: "no", audio: "no", other: "yes" },
        otherNote: "Offline, private API",
        rating: "4.8/5",
        bestFor: "Unlimited offline CLI",
        access: ["Local", "CLI", "API", "App"],
        free: "Unlimited (your PC)",
        reset: "None",
        resetGroup: "None",
        url: "https://ollama.com"
      },
      {
        name: "LM Studio (Local)",
        provider: "Element Labs · Local",
        caps: { chat: "yes", code: "yes", image: "partial", video: "no", audio: "no", other: "yes" },
        otherNote: "GUI + local server",
        rating: "4.4/5",
        bestFor: "Easy local GUI",
        access: ["Local", "App", "API"],
        free: "Unlimited (your PC)",
        reset: "None",
        resetGroup: "None",
        url: "https://lmstudio.ai"
      },
      {
        name: "OpenAI ChatGPT / Codex",
        provider: "OpenAI · Global",
        caps: { chat: "yes", code: "yes", image: "yes", video: "partial", audio: "yes", other: "yes" },
        otherNote: "Files, voice, search",
        rating: "4.5/5",
        bestFor: "General chat & voice",
        access: ["App", "CLI"],
        free: "Capped web tier",
        reset: "Rolling / Daily",
        resetGroup: "Daily",
        url: "https://openai.com"
      },
      {
        name: "Qwen / Qwen Code",
        provider: "Alibaba · Global",
        caps: { chat: "yes", code: "yes", image: "yes", video: "partial", audio: "partial", other: "yes" },
        otherNote: "Open weights, CLI",
        rating: "4.5/5",
        bestFor: "Free coding open weights",
        access: ["App", "CLI", "API", "Local"],
        free: "Free web & open weights",
        reset: "Daily / None",
        resetGroup: "Daily",
        url: "https://chat.qwen.ai"
      },
      {
        name: "DeepSeek",
        provider: "DeepSeek · Global",
        caps: { chat: "yes", code: "yes", image: "no", video: "no", audio: "no", other: "partial" },
        otherNote: "Reasoning + open weights",
        rating: "4.4/5",
        bestFor: "Logic & reasoning chat",
        access: ["App", "Local"],
        free: "Free web chat",
        reset: "Fair-use / None",
        resetGroup: "Daily",
        url: "https://chat.deepseek.com"
      },
      {
        name: "Claude Free",
        provider: "Anthropic · Global",
        caps: { chat: "yes", code: "yes", image: "no", video: "no", audio: "no", other: "yes" },
        otherNote: "Artifacts, PDFs, analysis",
        rating: "4.6/5",
        bestFor: "Writing & clean coding",
        access: ["App"],
        free: "Limited message quota",
        reset: "Rolling hours",
        resetGroup: "Daily",
        url: "https://claude.ai"
      },
      {
        name: "Mistral Le Chat",
        provider: "Mistral · EU",
        caps: { chat: "yes", code: "yes", image: "yes", video: "no", audio: "no", other: "yes" },
        otherNote: "Web search, fast chat",
        rating: "4.3/5",
        bestFor: "Fast EU-hosted chat",
        access: ["App", "API"],
        free: "Free web & API tier",
        reset: "Daily / Min",
        resetGroup: "Daily",
        url: "https://chat.mistral.ai"
      },
      {
        name: "Perplexity AI Free",
        provider: "Perplexity · Global",
        caps: { chat: "yes", code: "partial", image: "no", video: "no", audio: "no", other: "yes" },
        otherNote: "Live web citations",
        rating: "4.5/5",
        bestFor: "Cited web research",
        access: ["App"],
        free: "Free search + limited Pro",
        reset: "Daily",
        resetGroup: "Daily",
        url: "https://www.perplexity.ai"
      },
      {
        name: "Hugging Face Spaces",
        provider: "Hugging Face · Global",
        caps: { chat: "yes", code: "yes", image: "yes", video: "yes", audio: "yes", other: "yes" },
        otherNote: "Open demos & weights",
        rating: "4.6/5",
        bestFor: "Trying open-source AI",
        access: ["App", "API", "Local"],
        free: "Free ZeroGPU / Spaces",
        reset: "Daily",
        resetGroup: "Daily",
        url: "https://huggingface.co/spaces"
      },
      {
        name: "Cloudflare Workers AI",
        provider: "Cloudflare · Global",
        caps: { chat: "yes", code: "yes", image: "yes", video: "no", audio: "yes", other: "yes" },
        otherNote: "Serverless edge API",
        rating: "4.3/5",
        bestFor: "Free edge AI API",
        access: ["API"],
        free: "Free daily neurons quota",
        reset: "Daily",
        resetGroup: "Daily",
        url: "https://developers.cloudflare.com/workers-ai/"
      },
      {
        name: "Cerebras Cloud",
        provider: "Cerebras · US",
        caps: { chat: "yes", code: "yes", image: "no", video: "no", audio: "no", other: "no" },
        otherNote: "Ultra-fast inference",
        rating: "4.4/5",
        bestFor: "High-speed free LLM API",
        access: ["API", "App"],
        free: "Generous free RPM/TPM",
        reset: "Min / Daily",
        resetGroup: "Daily",
        url: "https://cloud.cerebras.ai"
      },
      {
        name: "Cohere Free Trial API",
        provider: "Cohere · Global",
        caps: { chat: "yes", code: "partial", image: "no", video: "no", audio: "no", other: "yes" },
        otherNote: "RAG, embeddings, rerank",
        rating: "4.2/5",
        bestFor: "Search & RAG apps",
        access: ["API", "App"],
        free: "Free trial rate limit",
        reset: "Monthly",
        resetGroup: "Monthly",
        url: "https://cohere.com"
      },
      {
        name: "Leonardo AI Free",
        provider: "Leonardo · Global",
        caps: { chat: "no", code: "no", image: "yes", video: "partial", audio: "no", other: "partial" },
        otherNote: "Upscaling, styles",
        rating: "4.4/5",
        bestFor: "Free daily AI images",
        access: ["App", "API"],
        free: "Free daily image tokens",
        reset: "Daily",
        resetGroup: "Daily",
        url: "https://leonardo.ai"
      },
      {
        name: "Kling AI Free",
        provider: "Kuaishou · Global",
        caps: { chat: "no", code: "no", image: "yes", video: "yes", audio: "no", other: "no" },
        otherNote: "Text/Image to video",
        rating: "4.3/5",
        bestFor: "Free short AI videos",
        access: ["App"],
        free: "Free monthly/daily credits",
        reset: "Monthly / Daily",
        resetGroup: "Daily",
        url: "https://klingai.com"
      },
      {
        name: "Suno AI Free",
        provider: "Suno · Global",
        caps: { chat: "no", code: "no", image: "no", video: "no", audio: "yes", other: "no" },
        otherNote: "Full songs & vocals",
        rating: "4.5/5",
        bestFor: "Free AI music & audio",
        access: ["App"],
        free: "Free daily song credits",
        reset: "Daily",
        resetGroup: "Daily",
        url: "https://suno.com"
      }
    ];

    const defaults=JSON.parse(JSON.stringify(TOOLS));
const OWNER_VALUES=['Owned','Installed','Trial','Not Used'];
const VERIFY_VALUES=['Unverified','Advertised','Personally verified'];
const ACCESS_VALUES=['App','IDE','CLI','API','Local'];
const CAP_KEYS=['chat','code','image','video','audio','other'];
const DETAIL_OPTIONS=['Image generation','Image understanding','File analysis','Audio transcription','Audio generation','Video understanding','Video generation','Tool use','Web research','Code execution'];
function enrich(t){return {...t,id:t.id||'tool-'+encodeURIComponent(t.name.toLowerCase()),ownership:OWNER_VALUES.includes(t.ownership)?t.ownership:'Not Used',verification:VERIFY_VALUES.includes(t.verification)?t.verification:'Unverified',source:typeof t.source==='string'?t.source:'',details:Array.isArray(t.details)?t.details.filter(x=>typeof x==='string'):[]}}
function validV4(t){return valid(t)&&typeof t.name==='string'&&t.name.trim().length>0&&t.name.length<=120&&typeof t.provider==='string'&&t.provider.trim().length>0&&typeof t.free==='string'&&t.free.trim().length>0&&typeof t.url==='string'&&/^https:\/\/[^\s]+$/.test(t.url)&&typeof t.caps==='object'&&CAP_KEYS.every(k=>['yes','no','partial'].includes(t.caps[k]))&&t.access.length>0&&t.access.every(a=>ACCESS_VALUES.includes(a))&&OWNER_VALUES.includes(t.ownership)&&VERIFY_VALUES.includes(t.verification)&&Array.isArray(t.details)&&t.details.length<=30&&t.details.every(x=>typeof x==='string'&&x.length>0&&x.length<100)&&typeof t.id==='string'&&t.id.length>0&&t.id.length<250&&typeof t.source==='string'&&(!t.source||/^https:\/\/[^\s]+$/.test(t.source))&&['Daily','Monthly','None'].includes(t.resetGroup)}

    const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
    try{const saved=JSON.parse(store.get('catalogV4')||store.get('catalogV3'));if(Array.isArray(saved)&&saved.every(valid))TOOLS.splice(0,TOOLS.length,...saved.map(enrich))}catch{}
TOOLS.splice(0,TOOLS.length,...TOOLS.map(enrich));
    let oldFavorites=[];try{const f=JSON.parse(store.get('favoritesV3')||'[]');if(Array.isArray(f))oldFavorites=f}catch{}
let v4Favorites=[];try{const f=JSON.parse(store.get('favoritesV4')||'[]');if(Array.isArray(f))v4Favorites=f}catch{}const favorites=new Set(v4Favorites);if(!store.get('favoritesV4'))for(const t of TOOLS)if(oldFavorites.includes(t.name))favorites.add(t.id);const selected=new Set();let favoritesOnly=false;
    function valid(t){return t&&typeof t.name==='string'&&typeof t.provider==='string'&&t.caps&&Array.isArray(t.access)&&typeof t.url==='string'&&t.url.startsWith('https://')&&typeof t.free==='string'&&typeof t.rating==='string'&&typeof t.bestFor==='string'&&typeof t.reset==='string'&&typeof t.resetGroup==='string'&&typeof t.otherNote==='string'}
    function esc(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
    function save(){store.set('catalogV4',JSON.stringify(TOOLS));store.set('favoritesV4',JSON.stringify([...favorites]))}
    function msg(t){document.getElementById('status').textContent=t}
    const tbody = document.getElementById("tbody");
    const searchEl = document.getElementById("search");
    const interfaceEl = document.getElementById("interfaceFilter");
    const resetEl = document.getElementById("resetFilter");
    const countEl = document.getElementById("count");
const ownershipEl=document.getElementById('ownershipFilter'),verificationEl=document.getElementById('verificationFilter'),detailEl=document.getElementById('detailFilter');
function refreshDetails(){const v=detailEl.value;const opts=[...new Set([...DETAIL_OPTIONS,...TOOLS.flatMap(t=>t.details)])].sort();detailEl.innerHTML='<option value="all">All detailed capabilities</option>'+opts.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');detailEl.value=opts.includes(v)?v:'all'}
    const activeCaps = new Set();
    const activeAccess = new Set();
    let sortKey = null;
    let sortDir = "desc";

    document.querySelectorAll("th.sortable:not(.or-sort)").forEach(th => {
      th.addEventListener("click", () => {
        const key = th.dataset.sort;
        if (sortKey === key) {
          sortDir = sortDir === "desc" ? "asc" : "desc";
        } else {
          sortKey = key;
          sortDir = key === "rating" ? "desc" : "asc";
        }
        render();
      });
    });

    document.querySelectorAll(".chip:not(.access-chip)").forEach(btn => {
      btn.addEventListener("click", () => {
        const cap = btn.dataset.cap;
        if (activeCaps.has(cap)) {
          activeCaps.delete(cap);
          btn.classList.remove("active");
        } else {
          activeCaps.add(cap);
          btn.classList.add("active");
        }
        render();
      });
    });

    document.querySelectorAll(".access-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const acc = btn.dataset.access;
        if (activeAccess.has(acc)) {
          activeAccess.delete(acc);
          btn.classList.remove("active");
        } else {
          activeAccess.add(acc);
          btn.classList.add("active");
        }
        render();
      });
    });

    function mark(val) {
      if (val === "yes") return `<span class="yes">✓</span>`;
      if (val === "partial") return `<span class="partial">~</span>`;
      return `<span class="no">—</span>`;
    }

    function render() {
        refreshDetails();
      const q = searchEl.value.trim().toLowerCase();
      const iface = interfaceEl.value;
      const rst = resetEl.value;

      const filtered = TOOLS.filter(t => {
        const text = [t.name, t.provider, t.otherNote, t.free, t.access.join(" "), t.details.join(" "), t.ownership, t.verification].join(" ").toLowerCase();
        if (q && !text.includes(q)) return false;
        if(favoritesOnly&&!favorites.has(t.id))return false;
          if(ownershipEl.value!=='all'&&t.ownership!==ownershipEl.value)return false;
          if(verificationEl.value!=='all'&&t.verification!==verificationEl.value)return false;
          if(detailEl.value!=='all'&&!t.details.includes(detailEl.value))return false;
        const purpose=document.getElementById('purpose').value;
        if(purpose==='local'&&!t.access.includes('Local'))return false;
        if(['code','video','image'].includes(purpose)&&t.caps[purpose]!=='yes')return false;
        if (iface !== "all" && !t.access.includes(iface)) return false;
        if (rst !== "all" && t.resetGroup !== rst) return false;
        for (const cap of activeCaps) {
          if (t.caps[cap] !== "yes") return false;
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
          if (sortKey === "rating") {
            va = parseFloat(a.rating);
            vb = parseFloat(b.rating);
          } else if (["chat", "code", "image", "video", "audio", "other"].includes(sortKey)) {
            va = capRank[a.caps[sortKey]];
            vb = capRank[b.caps[sortKey]];
          } else if (sortKey === "access") {
            va = a.access.join(", ").toLowerCase();
            vb = b.access.join(", ").toLowerCase();
          } else if (sortKey === "free") {
            va = a.free.toLowerCase();
            vb = b.free.toLowerCase();
          } else if (sortKey === "name") {
            va = a.name.toLowerCase();
            vb = b.name.toLowerCase();
          } else if (sortKey === "reset") {
            va = a.reset.toLowerCase();
            vb = b.reset.toLowerCase();
          } else if (sortKey === "promo") {
            va = (a.promo || "Check live").toLowerCase();
            vb = (b.promo || "Check live").toLowerCase();
          }
          if (va < vb) return sortDir === "asc" ? -1 : 1;
          if (va > vb) return sortDir === "asc" ? 1 : -1;
          return 0;
        });
      }

      document.querySelectorAll(".sort-ind").forEach(el => el.textContent = "");
      if (sortKey) {
        const ind = document.getElementById("sort-" + sortKey);
        if (ind) ind.textContent = sortDir === "asc" ? "▲" : "▼";
      }

      countEl.textContent = `Showing ${filtered.length} of ${TOOLS.length} models/tools`;
      document.getElementById('stats').innerHTML=[['Tools',TOOLS.length],['Coding',TOOLS.filter(t=>t.caps.code==='yes').length],['Video',TOOLS.filter(t=>t.caps.video==='yes').length],['Local',TOOLS.filter(t=>t.access.includes('Local')).length],['Favorites',favorites.size]].map(([k,v])=>`<div class="stat"><strong>${v}</strong>${k}</div>`).join('');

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
          <td class="center" title="${esc(t.otherNote)}">${mark(t.caps.other)}<div class="provider">${esc(t.otherNote)}</div><div class="provider">${esc(t.ownership)} · ${esc(t.verification)}${t.details.length?" · "+esc(t.details.join(", ")):""}</div>${t.source?`<div class="provider"><a href="${esc(t.source)}" target="_blank" rel="noopener noreferrer">Verification source ↗</a></div>`:""}<button type="button" class="edit-tool" data-id="${esc(t.id)}">Edit</button></td>
          <td>
            <div class="rating">★ ${esc(t.rating)}</div>
            <div class="best-for">${esc(t.bestFor)}</div>
          </td>
          <td>${t.access.map(a => `<span class="iface">${esc(a)}</span>`).join("")}</td>
          <td>${esc(t.free)}</td>
          <td><span class="reset-tag">${esc(t.reset)}</span></td>
          <td style="font-size:0.78rem;color:#cbd5e1;">${esc(t.promo || "Check live")}</td>
          <td><a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a></td><td><button class="favorite" data-name="${esc(t.id)}" aria-label="Favorite ${esc(t.name)}">${favorites.has(t.id)?'★':'☆'}</button> <input class="pick" type="checkbox" data-name="${esc(t.id)}" aria-label="Select ${esc(t.name)}" ${selected.has(t.id)?'checked':''} style="min-width:auto"></td>
        </tr>
      `).join("") || `<tr><td colspan="14" style="text-align:center;color:var(--muted);padding:18px;">No matching models found.</td></tr>`;
    }

    tbody.addEventListener('click',e=>{if(!e.target.matches('.favorite'))return;const n=e.target.dataset.name;favorites.has(n)?favorites.delete(n):favorites.add(n);save();render()});
    tbody.addEventListener('change',e=>{if(!e.target.matches('.pick'))return;const n=e.target.dataset.name;e.target.checked?selected.add(n):selected.delete(n)});
    document.getElementById('purpose').addEventListener('change',render);
    document.getElementById('favOnly').addEventListener('click',e=>{favoritesOnly=!favoritesOnly;e.target.textContent=favoritesOnly?'★ Favorites only':'☆ Favorites only';render()});
    function openEditor(t){const d=document.getElementById('toolEditor'),f=document.getElementById('toolForm');f.reset();f.elements.editId.value=t?.id||'';for(const k of ['name','url','provider','free','ownership','verification','source'])if(t)f.elements[k].value=t[k]||'';if(t){f.elements.access.value=t.access.join(', ');f.elements.details.value=t.details.join(', ');for(const k of CAP_KEYS)f.elements['cap_'+k].value=t.caps[k]}document.getElementById('saveTool').textContent=t?'Update tool':'Save tool';d.open=true;d.scrollIntoView({block:'nearest'});f.elements.name.focus()}
document.getElementById('add').onclick=()=>openEditor(null);
tbody.addEventListener('click',e=>{const b=e.target.closest('.edit-tool');if(b)openEditor(TOOLS.find(t=>t.id===b.dataset.id))});
document.getElementById('toolForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),editId=String(f.get('editId')),original=TOOLS.find(t=>t.id===editId),name=String(f.get('name')).trim(),url=String(f.get('url')).trim(),access=String(f.get('access')).split(',').map(x=>x.trim());if(!name||TOOLS.some(t=>t!==original&&t.name.toLowerCase()===name.toLowerCase())){msg('Tool name must be unique');return}if(!/^https:\/\/[^\s]+$/.test(url)||!access.length||access.some(a=>!ACCESS_VALUES.includes(a))){msg('Enter an HTTPS URL and valid access types');return}const caps=Object.fromEntries(CAP_KEYS.map(k=>[k,String(f.get('cap_'+k))]));const data={...(original||{}),name,url,provider:String(f.get('provider')).trim(),free:String(f.get('free')).trim(),access,caps,otherNote:original?.otherNote||'User added',rating:original?.rating||'0/5',bestFor:original?.bestFor||'User added',reset:original?.reset||'Unverified',resetGroup:original?.resetGroup||'Daily',ownership:String(f.get('ownership')),verification:String(f.get('verification')),source:String(f.get('source')).trim(),details:String(f.get('details')).split(',').map(x=>x.trim()).filter(Boolean)};const t=enrich(data);if(!validV4(t)||(!original&&TOOLS.some(x=>x.id===t.id))){msg('Invalid tool details');return}if(original)TOOLS.splice(TOOLS.indexOf(original),1,t);else TOOLS.push(t);save();render();e.target.reset();document.getElementById('toolEditor').open=false;msg(original?'Tool updated':'Tool added locally')});
document.getElementById('remove').addEventListener('click',()=>{if(!selected.size){msg('Select tools first');return}if(!confirm('Remove selected tools?'))return;for(let i=TOOLS.length-1;i>=0;i--)if(selected.has(TOOLS[i].id))TOOLS.splice(i,1);selected.clear();save();render()});
    document.getElementById('compare').addEventListener('click',()=>{const arr=TOOLS.filter(t=>selected.has(t.id)).slice(0,4);if(selected.size>4)msg('More than four selected; comparing first four only');if(arr.length<2){msg('Select 2 to 4 tools');return}const el=document.getElementById('comparison');const rows=[['Provider',t=>t.provider],['Free tier',t=>t.free],['Reset',t=>t.reset],['Best for',t=>t.bestFor],['Access',t=>t.access.join(', ')],['Ownership',t=>t.ownership],['Verification',t=>t.verification],['Detailed capabilities',t=>t.details.join(', ')||'Not recorded'],...['chat','code','image','video','audio','other'].map(c=>[c,t=>t.caps[c]])];el.innerHTML='<h3>Comparison</h3><table><thead><tr><th>Feature</th>'+arr.map(t=>`<th>${esc(t.name)}</th>`).join('')+'</tr></thead><tbody>'+rows.map(([label,fn])=>`<tr><th>${esc(label)}</th>${arr.map(t=>`<td>${esc(fn(t))}</td>`).join('')}</tr>`).join('')+'</tbody></table>';el.hidden=false});
    document.getElementById('export').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(TOOLS,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='ai-catalog.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
    document.getElementById('import').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>2000000)throw Error();const data=JSON.parse(await f.text());if(!Array.isArray(data)||data.length>1000||!data.every(valid)||new Set(data.map(t=>t.name.toLowerCase())).size!==data.length)throw Error();const incoming=data.map(enrich);if(!incoming.every(validV4)||new Set(incoming.map(t=>t.id)).size!==incoming.length)throw Error();if(!confirm('Replace current catalog with '+incoming.length+' imported tools? Export a backup first.')){e.target.value='';return;}const backup=JSON.stringify(TOOLS);store.set('catalogBackupV4',backup);TOOLS.splice(0,TOOLS.length,...incoming);selected.clear();save();render();msg('Imported '+data.length+' tools')}catch{msg('Invalid catalog JSON; unchanged')}e.target.value=''});
    document.getElementById('reset').addEventListener('click',()=>{if(!confirm('Restore original catalog?'))return;store.set('catalogBackupV4',JSON.stringify(TOOLS));TOOLS.splice(0,TOOLS.length,...JSON.parse(JSON.stringify(defaults)).map(enrich));selected.clear();favorites.clear();save();render()});
    document.getElementById('restoreBackup').addEventListener('click',()=>{try{const data=JSON.parse(store.get('catalogBackupV4'));if(!Array.isArray(data)||!data.every(validV4)||new Set(data.map(t=>t.id)).size!==data.length)throw Error('No valid backup');if(!confirm('Restore the last local catalog backup? Current data will be replaced.'))return;const current=JSON.stringify(TOOLS);TOOLS.splice(0,TOOLS.length,...data);store.set('catalogBackupV4',current);selected.clear();save();render();msg('Backup restored')}catch(e){msg('Cannot restore backup: '+e.message)}});
document.getElementById('theme').addEventListener('click',()=>{document.body.classList.toggle('light');store.set('themeV3',document.body.classList.contains('light')?'light':'dark')});if(store.get('themeV3')==='light')document.body.classList.add('light');
    searchEl.addEventListener("input", render);
    interfaceEl.addEventListener("change", render);
ownershipEl.addEventListener("change",render);verificationEl.addEventListener("change",render);detailEl.addEventListener("change",render);
    resetEl.addEventListener("change", render);
    render();

    const live=document.getElementById('live');
    const link=r=>/^https?:\/\//.test(r.url)?`<a style="white-space:normal" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>`:esc(r.title);
    const list=a=>a.length?'<ul style="margin-left:18px">'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>':'<p>None</p>';
    async function get(u){const r=await fetch(u);if(!r.ok)throw Error('HTTP '+r.status);return r.json()}
    const item=(title,url,info)=>({title,url,info});
    const free=async()=>(await get('https://openrouter.ai/api/v1/models')).data.filter(isFree);
    const sources={
      'OpenRouter free models':async q=>(await free()).filter(m=>q.toLowerCase().split(/\s+/).every(w=>m.id.toLowerCase().includes(w))).slice(0,15).map(m=>item(m.id,'https://openrouter.ai/'+m.id,'context '+m.context_length)),
      'Hugging Face':async q=>(await get('https://huggingface.co/api/models?sort=downloads&limit=10&search='+encodeURIComponent(q))).map(m=>item(m.id,'https://huggingface.co/'+m.id,(m.downloads||0).toLocaleString()+' downloads')),
      'GitHub':async q=>(await get('https://api.github.com/search/repositories?sort=stars&per_page=10&q='+encodeURIComponent(q))).items.map(r=>item(r.full_name,r.html_url,r.stargazers_count.toLocaleString()+' stars - '+(r.description||''))),
      'Hacker News (latest)':async q=>(await get('https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=10&query='+encodeURIComponent(q))).hits.map(h=>item(h.title,h.url||'https://news.ycombinator.com/item?id='+h.objectID,h.created_at.slice(0,10)))
    };
    async function search(q){
      const out=await Promise.all(Object.entries(sources).map(async([n,f])=>{try{return[n,{results:await f(q)}]}catch(e){return[n,{error:e.message}]}}));
      return Object.fromEntries(out);
    }
    async function changes(){
      const now=(await free()).map(m=>m.id).sort();
      let old=null;try{old=JSON.parse(store.get('freeSnap'))}catch{}
      const since=new Date().toLocaleString();
      store.set('freeSnap',JSON.stringify({since,models:now}));
      return{total:now.length,since:old?.since,added:old?now.filter(x=>!old.models.includes(x)):[],removed:old?old.models.filter(x=>!now.includes(x)):[]};
    }
    async function api(job,show){
      live.textContent='Loading...';
      try{live.innerHTML=show(await job())}catch(e){live.textContent='Failed: '+e.message}
    }
    document.getElementById('web').addEventListener('submit',e=>{e.preventDefault();api(()=>search(document.getElementById('webq').value.trim()),d=>Object.entries(d).map(([n,v])=>`<h3>${esc(n)}</h3>`+(v.error?`<p>${esc(v.error)}</p>`:list(v.results.map(r=>link(r)+' <span class="provider">'+esc(r.info)+'</span>')))).join(''))});
    document.getElementById('chg').onclick=()=>api(changes,d=>`<p>${d.total} free OpenRouter models. ${d.since?'Changes since '+esc(d.since):'First check saved; run again later to see changes.'}</p>`+(d.since?'<h3>Added</h3>'+list(d.added.map(esc))+'<h3>Removed</h3>'+list(d.removed.map(esc)):''));

    let orModels=[];
    // Media generators can charge per item while token prices show 0, so require the :free tag for them.
    const isFree=m=>m.pricing?.prompt==='0'&&m.pricing?.completion==='0'&&(m.id.endsWith(':free')||!(m.architecture?.output_modalities||[]).some(x=>x!=='text'));
    function canDo(m){
      const i=m.architecture?.input_modalities||[],o=m.architecture?.output_modalities||[],p=m.supported_parameters||[];
      return [[o.includes('text'),'Chat / text'],[i.includes('image'),'Reads images'],[i.includes('file'),'Reads files'],[i.includes('audio'),'Hears audio'],[i.includes('video'),'Watches video'],[o.includes('image'),'Makes images'],[o.includes('audio')||o.includes('speech'),'Makes audio'],[p.includes('tools'),'Uses tools'],[p.includes('reasoning'),'Reasoning']].filter(x=>x[0]).map(x=>x[1]);
    }
    const price=v=>v==null||Number(v)<0?'varies':'$'+Number((v*1e6).toFixed(3));
    let orKey=null,orDir=1;
    const orVal={name:m=>(m.name||m.id).toLowerCase(),context:m=>m.context_length||0,price:m=>{const v=Number(m.pricing?.prompt);return isFree(m)?0:v>0?v:Infinity}};
    document.querySelectorAll('.or-sort').forEach(th=>th.addEventListener('click',()=>{
      const k=th.dataset.or;orDir=orKey===k?-orDir:(k==='context'?-1:1);orKey=k;orRender();
    }));
    function getIt(m){
      const a=(u,t)=>`<a class="iface" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`;
      const text=(m.architecture?.output_modalities||['text']).includes('text');
      return (text?a('https://openrouter.ai/chat?models='+encodeURIComponent(m.id),'Web chat'):'')+a('https://openrouter.ai/'+m.id+'/api','API / CLI')+(m.hugging_face_id?a('https://huggingface.co/'+m.hugging_face_id,'Download (local)'):'');
    }
    function orRender(){
      const words=document.getElementById('orq').value.toLowerCase().split(/\s+/),only=document.getElementById('orfree').checked,cap=document.getElementById('orcap').value;
      const rows=orModels.filter(m=>(!only||isFree(m))&&(!cap||canDo(m).includes(cap))&&words.every(w=>(m.id+' '+m.name).toLowerCase().includes(w)));
      if(orKey)rows.sort((a,b)=>{const x=orVal[orKey](a),y=orVal[orKey](b);return x<y?-orDir:x>y?orDir:0});
      document.getElementById('orcount').textContent=rows.length+' of '+orModels.length+' models ('+orModels.filter(isFree).length+' free)';
      document.getElementById('orbody').innerHTML=rows.map(m=>`<tr><td><a style="white-space:normal" href="https://openrouter.ai/${esc(m.id)}" target="_blank" rel="noopener noreferrer">${esc(m.name||m.id)}</a></td><td>${canDo(m).map(c=>`<span class="iface">${c}</span>`).join('')}</td><td>${esc(m.context_length?.toLocaleString()||'?')}</td><td>${isFree(m)?'<span class="yes">Free</span>':esc(m.pricing?.prompt==='0'&&m.pricing?.completion==='0'?'Check model page':price(m.pricing?.prompt)+' / '+price(m.pricing?.completion))}</td><td>${getIt(m)}</td></tr>`).join('');
    }
    document.getElementById('orq').addEventListener('input',orRender);
    document.getElementById('orfree').addEventListener('change',orRender);
    document.getElementById('orcap').addEventListener('change',orRender);
    fetch('https://openrouter.ai/api/v1/models').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()})
      .then(d=>{orModels=d.data.sort((a,b)=>isFree(b)-isFree(a)||a.id.localeCompare(b.id));orRender()})
      .catch(e=>{document.getElementById('orcount').textContent='Could not load OpenRouter: '+e.message});
  
// My AI sites: shared list from sites.json plus ones added on this device
let shared=[],mine=[];
try{const x=JSON.parse(store.get('mySites'));if(Array.isArray(x))mine=x}catch{}
const okSite=x=>x&&typeof x.name==='string'&&typeof x.use==='string'&&/^https:\/\//.test(x.url);
function allSites(){return [...shared,...mine.filter(m=>!shared.some(x=>x.url===m.url))].filter(okSite)}
function showSites(){
  const row=x=>`<div class="site"><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.name)} ↗</a> <span class="provider">${esc(x.use)}</span>${mine.some(m=>m.url===x.url)&&!shared.some(m=>m.url===x.url)?` <button data-del="${esc(x.url)}">Remove</button>`:''}</div>`;
  const groups={},words=document.getElementById('sfind').value.toLowerCase().split(/\s+/).filter(Boolean);
  if(words.length){
    const hits=allSites().filter(x=>words.every(w=>[x.name,x.use,x.section].join(' ').toLowerCase().includes(w)));
    document.getElementById('sites').innerHTML=hits.map(row).join('')||'<p>No matching site.</p>';
    document.getElementById('extra').innerHTML='';
    return;
  }
  for(const x of allSites())(groups[String(x.section||'')]??=[]).push(x);
  const names=Object.keys(groups).filter(Boolean);
  document.getElementById('sites').innerHTML=(groups['']||[]).map(row).join('');
  document.getElementById('extra').innerHTML=names.map(n=>`<details class="box"><summary>${esc(n)}</summary>${groups[n].map(row).join('')}</details>`).join('');
  document.getElementById('seclist').innerHTML=names.map(n=>`<option value="${esc(n)}">`).join('');
  restoreBoxes();
}
document.getElementById('sfind').addEventListener('input',showSites);
document.getElementById('addsite').addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value.trim(),x={name:v('sname'),url:v('surl'),use:v('suse'),section:v('ssec')},msg=document.getElementById('smsg');
  if(!okSite(x)){msg.textContent='The link must start with https://';return}
  if(allSites().some(y=>y.url===x.url)){msg.textContent='Already listed';return}
  mine.push(x);if(x.section){boxState[x.section]=true;store.set('boxState',JSON.stringify(boxState))}store.set('mySites',JSON.stringify(mine));e.target.reset();msg.textContent='Saved on this device';showSites();
});
document.addEventListener('click',e=>{const u=e.target.dataset.del;if(!u)return;mine=mine.filter(m=>m.url!==u);store.set('mySites',JSON.stringify(mine));showSites()});
document.getElementById('sexport').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(allSites(),null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='sites.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
fetch('sites.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{shared=d;showSites()}).catch(()=>{document.getElementById('smsg').textContent='Shared sites.json not included in this test package; personal sites remain available';showSites()});

// Minimise sections and remember it on this device
let boxState={};
try{boxState=JSON.parse(store.get('boxState'))||{}}catch{}
const boxName=d=>d.querySelector('summary').textContent;
function restoreBoxes(){document.querySelectorAll('details.box').forEach(d=>{if(boxName(d) in boxState)d.open=boxState[boxName(d)]})}
document.addEventListener('toggle',e=>{if(!e.target.matches?.('details.box'))return;boxState[boxName(e.target)]=e.target.open;store.set('boxState',JSON.stringify(boxState))},true);
const setBoxes=o=>document.querySelectorAll('details.box').forEach(d=>d.open=o);
document.getElementById('minall').addEventListener('click',()=>setBoxes(false));
document.getElementById('openall').addEventListener('click',()=>setBoxes(true));
restoreBoxes();
