(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
                  set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
  const PLACEHOLDER = 'https://your-mllm-url';
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const toast = msg => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 1800); };

  /* ---------- server URL in samples ---------- */
  const base = () => store.get('mllm-base') || PLACEHOLDER;
  $$('pre.code code, code.base').forEach(c => { c.dataset.raw = c.textContent; });
  function applyBase() {
    const b = base();
    $$('pre.code code, code.base').forEach(c => { c.textContent = c.dataset.raw.split(PLACEHOLDER).join(b); });
    $$('pre.code').forEach(highlight);
    const btn = $('#seturl'); if (btn) { btn.textContent = b === PLACEHOLDER ? 'Set server URL' : 'Server: ' + b.replace(/^https?:\/\//, '').slice(0, 22); btn.classList.toggle('ok', b !== PLACEHOLDER); }
  }

  /* ---------- tiny highlighter ---------- */
  function highlight(pre) {
    const code = pre.querySelector('code'), lang = pre.dataset.lang, src = code.textContent;
    let rules;
    if (lang === 'json') rules = [[/"(?:[^"\\]|\\.)*"(?=\s*:)/y, 't-p'], [/"(?:[^"\\]|\\.)*"/y, 't-s'], [/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/y, 't-n'], [/\b(?:true|false|null)\b/y, 't-k']];
    else if (lang === 'bash' || lang === 'text') rules = [[/#[^\n]*/y, 't-c'], [/'(?:[^'\\]|\\.)*'/y, 't-s'], [/"(?:[^"\\]|\\.)*"/y, 't-s'], [/\b(?:curl|export)\b/y, 't-k'], [/(?<=\s)-{1,2}[A-Za-z][\w-]*/y, 't-f'], [/\$[A-Z_]+/y, 't-n']];
    else rules = [[/#[^\n]*|\/\/[^\n]*/y, 't-c'], [/f?"(?:[^"\\]|\\.)*"/y, 't-s'], [/'(?:[^'\\]|\\.)*'/y, 't-s'], [/`(?:[^`\\]|\\.)*`/y, 't-s'],
      [/\b(?:import|from|print|const|await|async|return|new|True|False|None|true|false|null)\b/y, 't-k'], [/\b\d+\b/y, 't-n'], [/\b[a-zA-Z_]\w*(?=\()/y, 't-f']];
    let out = '', i = 0, plain = '';
    while (i < src.length) {
      let hit = null;
      for (const [re, cls] of rules) { re.lastIndex = i; const m = re.exec(src); if (m && m[0].length) { hit = [m[0], cls]; break; } }
      if (hit) { out += esc(plain) + `<span class="${hit[1]}">${esc(hit[0])}</span>`; plain = ''; i += hit[0].length; }
      else { plain += src[i]; i++; }
    }
    code.innerHTML = out + esc(plain);
  }

  /* ---------- code tabs (synced across the page) ---------- */
  function setTab(i) {
    store.set('mllm-tab', i);
    $$('.cb').forEach(cb => {
      if (!cb.querySelector('.tab')) return;
      cb.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab == i));
      cb.querySelectorAll('pre[data-pane]').forEach(p => p.classList.toggle('hide', p.dataset.pane != i));
    });
  }
  document.addEventListener('click', ev => {
    const t = ev.target.closest('.tab'); if (t) setTab(t.dataset.tab);
    const c = ev.target.closest('.copy');
    if (c) {
      const pre = [...c.closest('.cb').querySelectorAll('pre')].find(p => !p.classList.contains('hide'));
      navigator.clipboard.writeText(pre.textContent).then(() => { c.textContent = 'Copied'; c.classList.add('ok'); setTimeout(() => { c.textContent = 'Copy'; c.classList.remove('ok'); }, 1400); });
    }
  });

  /* ---------- theme ---------- */
  $('#theme').onclick = () => { const d = document.documentElement, n = d.dataset.theme === 'dark' ? 'light' : 'dark'; d.dataset.theme = n; store.set('mllm-theme', n); };

  /* ---------- mobile nav ---------- */
  $('.menu').onclick = () => document.body.classList.toggle('nav-open');
  $('.scrim').onclick = () => document.body.classList.remove('nav-open');
  const on = $('.nav-a.on'); if (on) on.scrollIntoView({ block: 'center' });

  /* ---------- sidebar filter ---------- */
  $('#filter').addEventListener('input', e => {
    const q = e.target.value.toLowerCase().trim();
    $$('.nav-sec').forEach(sec => {
      let any = false;
      sec.querySelectorAll('.nav-a').forEach(a => { const ok = !q || a.textContent.toLowerCase().includes(q); a.style.display = ok ? '' : 'none'; any ||= ok; });
      sec.style.display = any ? '' : 'none';
    });
  });

  /* ---------- heading anchors + TOC highlight ---------- */
  $$('article h2[id], article h3[id]').forEach(h => { const a = document.createElement('a'); a.className = 'anchor'; a.href = '#' + h.id; a.textContent = '#'; a.setAttribute('aria-label', 'Link to section'); h.appendChild(a); });
  const tocLinks = $$('.toc a');
  if (tocLinks.length) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) tocLinks.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-70px 0px -70% 0px' });
    tocLinks.forEach(l => { const h = document.getElementById(l.getAttribute('href').slice(1)); if (h) io.observe(h); });
  }

  /* ---------- modal helper ---------- */
  function modal(html, wire) {
    const bg = document.createElement('div'); bg.className = 'modal-bg'; bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    const close = () => { bg.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    bg.addEventListener('mousedown', e => { if (e.target === bg) close(); });
    document.addEventListener('keydown', onKey); document.body.appendChild(bg); wire(bg, close);
  }

  /* ---------- search ---------- */
  let index = null;
  async function openSearch() {
    if (!index) { try { index = await fetch('search.json').then(r => r.json()); } catch (e) { index = []; } }
    modal('<input placeholder="Search pages and endpoints…" aria-label="Search"><div class="results"></div>', (bg, close) => {
      const inp = bg.querySelector('input'), box = bg.querySelector('.results'); let sel = 0, hits = [];
      const render = () => {
        const q = inp.value.toLowerCase().trim();
        hits = (q ? index.filter(x => (x.t + ' ' + x.k).toLowerCase().includes(q)) : index.filter(x => x.k === 'page')).slice(0, 40);
        sel = Math.min(sel, Math.max(hits.length - 1, 0));
        box.innerHTML = hits.length ? hits.map((x, i) => `<a class="res${i === sel ? ' on' : ''}" href="${x.u}"><span>${esc(x.t)}</span><small>${esc(x.k === 'page' ? 'Page' : x.k)}</small></a>`).join('') : '<div class="empty">No results</div>';
      };
      inp.addEventListener('input', () => { sel = 0; render(); });
      inp.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, hits.length - 1); render(); e.preventDefault(); }
        if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); }
        if (e.key === 'Enter' && hits[sel]) { location.href = hits[sel].u; close(); }
      });
      box.addEventListener('click', () => setTimeout(close, 0));
      render(); inp.focus();
    });
  }
  $('.search').onclick = openSearch;
  document.addEventListener('keydown', e => {
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName))) { e.preventDefault(); openSearch(); }
  });

  /* ---------- server URL setting ---------- */
  $('#seturl').onclick = () => modal(`<div class="modal-pad"><h3>Your MLLM server URL</h3>
      <p>Find it in your dashboard under <b>API &amp; Keys</b>. Every code sample on this site will use it. It's saved only in this browser.</p>
      <input placeholder="https://..." value="${base() === PLACEHOLDER ? '' : esc(base())}" aria-label="Server URL">
      <div class="row-b"><button class="btn-s" data-reset>Reset</button><button class="btn-p" data-save>Save</button></div></div>`, (bg, close) => {
    const inp = bg.querySelector('input'); inp.focus();
    const save = () => { let v = inp.value.trim().replace(/\/+$/, ''); if (v && !/^https?:\/\//.test(v)) v = 'https://' + v; store.set('mllm-base', v || null); applyBase(); close(); toast(v ? 'Code samples updated' : 'Reset'); };
    bg.querySelector('[data-save]').onclick = save; inp.onkeydown = e => { if (e.key === 'Enter') save(); };
    bg.querySelector('[data-reset]').onclick = () => { inp.value = ''; save(); };
  });

  /* ---------- copy page / open in Claude ---------- */
  const mdUrl = new URL($('link[rel=alternate][type="text/markdown"]').getAttribute('href'), location.href).href;
  $$('[data-copypage]').forEach(b => b.onclick = async () => {
    try { const t = await fetch(mdUrl).then(r => r.text()); await navigator.clipboard.writeText(t.split(PLACEHOLDER).join(base())); b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy page', 1400); }
    catch (e) { toast('Could not copy'); }
  });
  const site = document.body.dataset.site;
  $$('[data-openclaude]').forEach(a => {
    const q = `Read the MLLM API docs at ${site}/llms-full.txt (this page: ${mdUrl}). Help me with my MLLM bot. My server URL is ${base()}.`;
    a.href = 'https://claude.ai/new?q=' + encodeURIComponent(q);
  });

  setTab(store.get('mllm-tab') || 0);
  applyBase();
})();
