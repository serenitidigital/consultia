/* Consultia — navegación compartida (portada y páginas internas):
   megamenú de especialidades, buscador rápido y aviso al abrir WhatsApp. */
(function(){
  const me = document.currentScript;
  const BASE = (me && me.dataset.base) || '';
  const D = window.CONSULTIA_BUSCAR || {esp: [], team: []};
  const WA = '528139940082';
  const tr = (ev, data) => { if(typeof window.track === 'function') window.track(ev, data); };
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const stem = w => w.length > 4 ? w.replace(/(es|s)$/, '') : w;

  /* ---------- Aviso al abrir WhatsApp ---------- */
  function toast(msg){
    let t = document.getElementById('toast');
    if(!t){ t = document.createElement('div'); t.className = 'toast'; t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.k); toast.k = setTimeout(() => t.classList.remove('show'), 2800);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="https://wa.me/"]');
    if(a && !e.defaultPrevented) toast('Te abrimos WhatsApp con tu mensaje listo.');
  });

  /* ---------- Compartir (especialidad o especialista) ---------- */
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-share]'); if(!b) return;
    const title = b.dataset.share || document.title, url = location.href;
    const text = title + ' · Consultia Salud Integral, Paseo Solares 228, Zapopan';
    tr('compartir', {pagina: location.pathname, medio: navigator.share ? 'nativo' : 'whatsapp'});
    if(navigator.share){ try { await navigator.share({title, text, url}); return; } catch(err){ if(err && err.name === 'AbortError') return; } }
    window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url), '_blank', 'noopener');
  });

  /* ---------- Megamenú ---------- */
  document.querySelectorAll('.nav-item.has-mega').forEach(it => {
    const link = it.querySelector('.nav-link');
    const close = () => it.classList.add('closed');
    link.addEventListener('click', close);
    it.querySelectorAll('.mega a').forEach(a => a.addEventListener('click', close));
    it.addEventListener('keydown', e => { if(e.key === 'Escape'){ close(); link.focus(); } });
    it.addEventListener('mouseleave', () => it.classList.remove('closed'));
    it.addEventListener('focusout', e => { if(!it.contains(e.relatedTarget)) it.classList.remove('closed'); });
  });

  /* ---------- Buscador ---------- */
  const STOP = new Set('de del la el los las lo mi mis me y e o en con para por un una unos unas que tengo tiene siento me duele dolor de a al su sus tu tus se es muy mas'.split(' '));
  const ESP = D.esp.map(s => Object.assign({}, s, {
    _n: norm(s.name + ' ' + (s.largo || '')), _k: norm(s.kw), _m: s.motivos.map(norm), _x: norm(s.texto)
  }));
  const TEAM = D.team.map(t => Object.assign({}, t, { _n: norm(t.name), _r: norm(t.role + ' ' + t.espName) }));
  const espIcon = id => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (D.icons[id] || '') + '</svg>';

  function buscar(q){
    let words = norm(q).replace(/[^a-z0-9ñ\s]/g, ' ').split(/\s+/).filter(Boolean);
    const content = words.filter(w => !STOP.has(w) || words.length === 1);
    words = (content.length ? content : words).map(stem).filter(w => w.length > 1);
    if(!words.length) return [];
    const out = [];
    ESP.forEach(s => {
      let sc = 0, hits = 0, motivo = null;
      words.forEach(w => {
        let p = 0;
        if(s._n.split(/\s+/).some(x => x.startsWith(w))) p = 8;
        else if(s._n.includes(w)) p = 6;
        else if(s._k.includes(w)) p = 4;
        else { const i = s._m.findIndex(m => m.includes(w)); if(i > -1){ p = 3; if(!motivo) motivo = s.motivos[i]; } else if(s._x.includes(w)) p = 1; }
        if(p){ sc += p; hits++; }
      });
      if(hits && hits >= Math.ceil(words.length / 2)) out.push({tipo: 'esp', sc: sc + hits * 2, s, motivo});
    });
    TEAM.forEach(t => {
      let sc = 0, hits = 0;
      words.forEach(w => {
        let p = 0;
        if(t._n.split(/\s+/).some(x => x.startsWith(w))) p = 7;
        else if(t._r.includes(w)) p = 2;
        if(p){ sc += p; hits++; }
      });
      if(hits && hits >= Math.ceil(words.length / 2)) out.push({tipo: 'team', sc: sc + hits * 2, t});
    });
    return out.sort((a, b) => b.sc - a.sc).slice(0, 9);
  }

  const wrap = document.createElement('div');
  wrap.className = 'srch'; wrap.id = 'srch'; wrap.hidden = true;
  wrap.innerHTML = '<div class="srch-backdrop" data-srch-close></div>'
    + '<div class="srch-panel" role="dialog" aria-modal="true" aria-labelledby="srchLabel">'
    +   '<div class="srch-bar"><svg class="srch-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>'
    +     '<label class="sr-only" id="srchLabel" for="srchInput">Buscar especialidad, especialista o motivo de consulta</label>'
    +     '<input id="srchInput" type="search" autocomplete="off" spellcheck="false" placeholder="Especialidad, especialista o lo que sientes" role="combobox" aria-expanded="true" aria-controls="srchList" aria-autocomplete="list">'
    +     '<button class="srch-close" type="button" data-srch-close aria-label="Cerrar buscador"><span class="k">Esc</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
    +   '<div class="srch-body"><p class="srch-head" id="srchHead"></p><ul class="srch-list" id="srchList" role="listbox" aria-labelledby="srchHead"></ul><div class="srch-empty" id="srchEmpty" hidden></div></div>'
    +   '<p class="srch-foot"><span><kbd>↑</kbd><kbd>↓</kbd> para moverte</span><span><kbd>Enter</kbd> para abrir</span><span><kbd>Esc</kbd> para cerrar</span></p>'
    + '</div>';
  document.body.appendChild(wrap);
  const input = wrap.querySelector('#srchInput'), list = wrap.querySelector('#srchList'), head = wrap.querySelector('#srchHead'), empty = wrap.querySelector('#srchEmpty');
  let active = -1, lastFocus = null, lastQ = '', lastN = 0, clicked = false;

  const espItem = (s, sub) => ({href: BASE + 'especialidades/' + s.id + '.html', ico: espIcon(s.id), title: s.name, sub: sub, tag: 'Especialidad'});
  const teamItem = t => ({href: BASE + 'especialistas/' + t.slug + '.html', img: BASE + t.foto, title: t.name, sub: t.role, tag: 'Especialista'});

  function paint(items, label){
    head.textContent = label;
    list.innerHTML = items.map((it, i) => '<li role="option" id="srch-o' + i + '" aria-selected="false"><a href="' + it.href + '" tabindex="-1">'
      + (it.img ? '<span class="srch-av"><img src="' + it.img + '" alt="" loading="lazy"></span>' : '<span class="srch-ic">' + (it.ico || '') + '</span>')
      + '<span class="srch-t"><b>' + esc(it.title) + '</b>' + (it.sub ? '<span>' + esc(it.sub) + '</span>' : '') + '</span>'
      + (it.tag ? '<span class="srch-tag">' + it.tag + '</span>' : '') + '</a></li>').join('');
    list.hidden = !items.length;
    setActive(items.length ? 0 : -1);
  }
  function setActive(i){
    const opts = list.querySelectorAll('[role="option"]');
    opts.forEach((o, k) => o.setAttribute('aria-selected', k === i ? 'true' : 'false'));
    active = i;
    if(i > -1){ input.setAttribute('aria-activedescendant', opts[i].id); opts[i].scrollIntoView({block: 'nearest'}); }
    else input.removeAttribute('aria-activedescendant');
  }
  function sugerencias(){
    empty.hidden = true;
    const pick = ['psicologia', 'pediatria', 'medicina', 'dental', 'ginecologia', 'fisioterapia'].map(id => ESP.find(s => s.id === id)).filter(Boolean);
    const items = pick.map(s => espItem(s, s.short));
    items.push({href: BASE + (BASE ? 'index.html' : '') + '#orientador', ico: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.6M12 17h.01"/></svg>', title: 'No sé con quién ir', sub: 'Responde dos preguntas y te orientamos', tag: ''});
    paint(items, 'Lo más buscado');
  }
  function run(){
    const q = input.value.trim(); lastQ = q;
    if(!q){ lastN = 0; return sugerencias(); }
    const r = buscar(q); lastN = r.length;
    if(!r.length){
      paint([], '');
      empty.hidden = false;
      const wa = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hola, busco atención para: ' + q + '. Vengo de la web.');
      empty.innerHTML = '<p>No encontramos «' + esc(q) + '». Cuéntanos qué necesitas y recepción te dice con quién ir.</p>'
        + '<a class="btn btn-primary" href="' + wa + '" target="_blank" rel="noopener" data-event="clic_whatsapp_buscador">Preguntar por WhatsApp</a>';
      return;
    }
    empty.hidden = true;
    paint(r.map(x => x.tipo === 'esp' ? espItem(x.s, x.motivo ? 'Atiende: ' + x.motivo : x.s.short) : teamItem(x.t)), r.length === 1 ? '1 resultado' : r.length + ' resultados');
  }
  function focusables(){ return [...wrap.querySelectorAll('input, button, .srch-empty a')].filter(el => el.offsetParent !== null); }
  function open(){
    if(!wrap.hidden) return;
    lastFocus = document.activeElement; clicked = false;
    wrap.hidden = false; document.body.classList.add('no-scroll');
    requestAnimationFrame(() => wrap.classList.add('show'));
    input.value = ''; run(); input.focus();
    tr('abrir_buscador', {pagina: location.pathname});
  }
  function close(){
    if(wrap.hidden) return;
    if(lastQ && !clicked) tr('busqueda', {termino: lastQ, resultados: lastN});
    wrap.classList.remove('show'); wrap.hidden = true; document.body.classList.remove('no-scroll');
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.consultiaBuscar = open;
  input.addEventListener('input', run);
  input.addEventListener('keydown', e => {
    const n = list.querySelectorAll('[role="option"]').length;
    if(e.key === 'ArrowDown' && n){ e.preventDefault(); setActive((active + 1) % n); }
    else if(e.key === 'ArrowUp' && n){ e.preventDefault(); setActive((active - 1 + n) % n); }
    else if(e.key === 'Enter' && active > -1){ e.preventDefault(); list.querySelectorAll('[role="option"] a')[active].click(); }
  });
  list.addEventListener('click', e => {
    const a = e.target.closest('a'); if(!a) return;
    clicked = true;
    tr('busqueda', {termino: lastQ, resultados: lastN, resultado: a.querySelector('b').textContent});
    if(a.hash && (!BASE) && a.getAttribute('href').startsWith('#')){ close(); }
  });
  list.addEventListener('mousemove', e => {
    const li = e.target.closest('[role="option"]'); if(!li) return;
    const i = [...list.children].indexOf(li); if(i !== active) setActive(i);
  });
  wrap.addEventListener('click', e => { if(e.target.closest('[data-srch-close]')) close(); });
  wrap.addEventListener('keydown', e => {
    if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); close(); }
    if(e.key === 'Tab'){
      const f = focusables(); if(!f.length) return;
      const i = f.indexOf(document.activeElement);
      if(e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); }
      else if(!e.shiftKey && i === f.length - 1){ e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener('click', e => { const b = e.target.closest('[data-srch-open]'); if(b){ e.preventDefault(); open(); } });
  document.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    const typing = /input|textarea|select/i.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if((k === 'k' && (e.metaKey || e.ctrlKey)) || (k === '/' && !typing)){ e.preventDefault(); wrap.hidden ? open() : close(); }
  });
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  document.querySelectorAll('.search-btn .k').forEach(k => { k.textContent = mac ? '⌘K' : 'Ctrl K'; });
})();
