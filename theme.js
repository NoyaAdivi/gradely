/* theme.js: Gradely's own look and motion ("graduation night").
   - draws an animated scene in the top section of the page
   - gathers the small language and dark-mode buttons into one quiet settings menu,
     so the top bar stays calm and never shifts (the buttons keep working exactly as before)
   Nothing here changes data. Animations stop for reduced motion or "stop animations". */
(() => {
  'use strict';
  const CFG = {"hero": "header.hero", "prepend": true, "head": "nav.top", "calm": "nav.top", "move": [{"sel": "#langBtn", "he": "English", "en": "עברית"}, {"sel": "#themeBtn", "he": "מצב כהה", "en": "Dark mode"}], "float": ["🎓", "⭐", "📘", "✏️"]};
  const SCENE = `<svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="190" cy="192" rx="160" ry="7" fill="var(--sk-shadow)"/>
  <g transform="translate(60 0)">
    <rect x="0" y="178" width="150" height="4" rx="2" fill="var(--sk-line)"/>
    <rect class="gr-bar gb1" x="8" y="118" width="26" height="60" rx="7" fill="var(--gr-peri)"/>
    <rect class="gr-bar gb2" x="44" y="98" width="26" height="80" rx="7" fill="var(--gr-blush)"/>
    <rect class="gr-bar gb3" x="80" y="80" width="26" height="98" rx="7" fill="var(--gr-mint)"/>
    <rect class="gr-bar gb4" x="116" y="56" width="26" height="122" rx="7" fill="var(--gr-gold)"/>
    <path class="gr-line" d="M21 112L57 92 93 74 129 50" fill="none" stroke="var(--gr-peri-d)" stroke-width="3" stroke-linecap="round" stroke-dasharray="140"/>
  </g>
  <g class="gr-diploma"><rect x="236" y="120" width="96" height="58" rx="8" fill="var(--sk-paper)" stroke="var(--sk-line)" stroke-width="2.5"/><rect x="250" y="134" width="56" height="5" rx="2.5" fill="var(--sk-ink)" opacity=".3"/><rect x="250" y="146" width="40" height="5" rx="2.5" fill="var(--sk-ink)" opacity=".3"/><circle cx="314" cy="160" r="10" fill="var(--gr-gold)" stroke="var(--gr-gold-d)" stroke-width="2"/><path d="M309 168l-3 10 8-4 8 4-3-10" fill="var(--gr-blush-d)"/></g>
  <g class="gr-score"><rect x="246" y="58" width="80" height="40" rx="20" fill="var(--gr-peri)" stroke="var(--gr-peri-d)" stroke-width="2"/><text x="286" y="85" text-anchor="middle" font-size="20" font-weight="700" fill="var(--gr-peri-d)" style="font-family:var(--gr-mono)">92.4</text></g>
  <g class="gr-cap"><g transform="translate(190 60)"><path d="M-40 0L0-18 40 0 0 18z" fill="var(--gr-ink)"/><path d="M-22 8v16c0 6 44 6 44 0V8L0 18z" fill="var(--gr-ink)" opacity=".85"/><path d="M30 4v22" stroke="var(--gr-gold)" stroke-width="3"/><circle cx="30" cy="28" r="4" fill="var(--gr-gold)"/></g></g>
  <g class="gr-stars"><path d="M120 28l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="var(--gr-gold)"/><path d="M262 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="var(--gr-blush-d)"/><path d="M40 60l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="var(--gr-peri-d)"/></g>
</svg>`;
  const EN = () => (document.documentElement.lang || '').startsWith('en');
  const $ = (s, r = document) => r.querySelector(s);

  function sceneLang(root = document) { root.querySelectorAll('.sk-scene [data-en], .sk-scene[data-x] [data-en]').forEach(x => { x.textContent = EN() ? x.dataset.en : x.dataset.he; }); }
  new MutationObserver(() => sceneLang()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  function scene() {
    const host = $(CFG.hero);
    if (!host || host.querySelector('.sk-scene')) return;
    const s = document.createElement('div');
    s.className = 'sk-scene';
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = SCENE;
    s.querySelectorAll('[data-en]').forEach(x => { x.dataset.he = x.textContent; });
    sceneLang(s);
    const anchor = CFG.after && host.querySelector(CFG.after);
    anchor ? anchor.after(s) : CFG.prepend ? host.prepend(s) : host.appendChild(s);
    host.classList.add('sk-hero');
  }

  /* one settings button instead of a row of small ones */
  function menu() {
    const head = $(CFG.head);
    if (!head || head.querySelector('.sk-cfg')) return;
    const items = CFG.move.map(m => ({ m, el: $(m.sel) })).filter(x => x.el);
    if (!items.length) return;
    const wrap = document.createElement('div');
    wrap.className = 'sk-cfgw';
    wrap.innerHTML = `<button type="button" class="sk-cfg" aria-expanded="false" aria-controls="sk-panel"><span aria-hidden="true">⚙️</span><b class="sk-cfg-t"></b></button><div class="sk-panel" id="sk-panel" role="menu" hidden></div>`;
    const btn = wrap.firstElementChild, panel = wrap.lastElementChild;
    items.forEach(({ m, el }) => {
      const row = document.createElement('div');
      row.className = 'sk-row';
      row.innerHTML = `<span class="sk-l"></span>`;
      row.firstElementChild.dataset.he = m.he; row.firstElementChild.dataset.en = m.en;
      row.appendChild(el);
      panel.appendChild(row);
    });
    (CFG.headAnchor ? $(CFG.headAnchor) : head).appendChild(wrap);
    const label = () => {
      btn.querySelector('.sk-cfg-t').textContent = EN() ? 'Settings' : 'הגדרות';
      btn.setAttribute('aria-label', EN() ? 'Settings' : 'הגדרות');
      panel.querySelectorAll('.sk-l').forEach(l => { l.textContent = EN() ? l.dataset.en : l.dataset.he; });
    };
    label();
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    const close = () => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', e => { e.stopPropagation(); const open = panel.hidden; panel.hidden = !open; btn.setAttribute('aria-expanded', String(open)); });
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
  }

  function bgfx() {
    if (!CFG.float || document.querySelector('.sk-bgfx')) return;
    const f = document.createElement('div');
    f.className = 'sk-bgfx'; f.setAttribute('aria-hidden', 'true');
    f.innerHTML = CFG.float.map(x => `<i>${x}</i>`).join('');
    document.body.prepend(f);
  }

  function run() { if (CFG.calm) document.querySelectorAll(CFG.calm).forEach(e => e.classList.add('sk-calm')); scene(); menu(); bgfx(); }
  function start() {
    run();
    let q = false;
    new MutationObserver(() => { if (!q) { q = true; requestAnimationFrame(() => { q = false; scene(); }); } })
      .observe(document.body, { childList: true, subtree: true });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
