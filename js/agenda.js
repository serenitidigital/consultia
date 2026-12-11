/* Consultia — agenda en línea incrustada (calendarios de HighLevel)
   - Carga el calendario solo cuando el paciente se acerca a la sección (#agenda) o toca "Agendar".
   - Si el navegador o el entorno bloquean el calendario, muestra un botón para abrirlo en otra pestaña.
   - Cuando la cita queda agendada, lleva a la página de gracias con el especialista (y la hora, si el calendario la envía). */
(function(){
  const me = document.currentScript;
  const BASE = (me && me.dataset.base) || '';
  const boxes = [...document.querySelectorAll('[data-agenda]')];
  const tr = (ev, data) => { if(typeof window.track === 'function') window.track(ev, data); };
  const HL = /^https:\/\/([a-z0-9-]+\.)*(leadconnectorhq\.com|msgsndr\.com)$/;
  let script = 'none';

  function estado(box, s){
    box.classList.remove('is-wait','is-live','is-fallback','is-elige');
    box.classList.add('is-' + s);
    const w = box.querySelector('.agenda-wait'), f = box.querySelector('.agenda-fallback'), e = box.querySelector('.agenda-elige');
    if(w) w.hidden = s !== 'wait';
    if(f) f.hidden = s !== 'fallback';
    if(e) e.hidden = s !== 'elige';
  }
  function cargarScript(){
    if(script !== 'none') return;
    script = 'loading';
    const s = document.createElement('script');
    s.src = 'https://link.msgsndr.com/js/form_embed.js'; s.async = true;
    s.onload = () => { script = 'ok'; };
    s.onerror = () => { script = 'error'; };
    document.body.appendChild(s);
  }
  function cargar(box){
    if(!box || box.dataset.loaded || !box.dataset.src) return;
    box.dataset.loaded = '1';
    estado(box, 'wait');
    const f = document.createElement('iframe');
    f.src = box.dataset.src;
    f.id = box.dataset.id;
    f.title = box.dataset.title || 'Agenda de citas';
    f.setAttribute('scrolling', 'no');
    f.setAttribute('allow', 'payment');
    f.className = 'agenda-frame';
    box.appendChild(f);
    cargarScript();
    // Si en 10 s el calendario no respondió, se ofrece abrirlo aparte (si después responde, vuelve a mostrarse)
    const n = box.dataset.n = String((+box.dataset.n || 0) + 1);
    setTimeout(() => { if(box.dataset.n === n && !box.classList.contains('is-live')) estado(box, 'fallback'); }, 10000);
  }
  function respaldo(){ boxes.forEach(b => { if(b.dataset.src && !b.classList.contains('is-live')) estado(b, 'fallback'); }); }

  // Especialistas con varios tipos de cita (p. ej. vacuna 30 min / prueba 1 h): el paciente elige primero
  // y se carga el calendario de esa duración.
  document.querySelectorAll('[data-agenda-tipo]').forEach(grupo => {
    const box = grupo.parentElement.querySelector('[data-agenda]');
    if(!box) return;
    estado(box, 'elige');
    const ops = [...grupo.querySelectorAll('[data-src]')];
    ops.forEach(op => op.addEventListener('click', () => {
      if(op.getAttribute('aria-pressed') === 'true') return;
      ops.forEach(o => o.setAttribute('aria-pressed', o === op ? 'true' : 'false'));
      const viejo = box.querySelector('iframe'); if(viejo) viejo.remove();
      box.dataset.src = op.dataset.src; box.dataset.id = op.dataset.id;
      if(op.dataset.title) box.dataset.title = op.dataset.title;
      box.querySelectorAll('[data-agenda-link]').forEach(a => { a.href = op.dataset.src; });
      delete box.dataset.loaded;
      tr(op.dataset.event || 'agenda_tipo', {pagina: location.pathname});
      cargar(box);
      // En celular el calendario queda abajo de las opciones: se lleva al paciente hasta él
      if(window.matchMedia('(max-width: 900px)').matches) box.scrollIntoView({behavior: 'smooth', block: 'start'});
    }));
  });

  if(boxes.length){
    // Bloqueado por el entorno (por ejemplo, una vista previa con políticas de seguridad estrictas)
    document.addEventListener('securitypolicyviolation', ev => { if(/leadconnectorhq|msgsndr/.test(ev.blockedURI || '')) respaldo(); });
    if('IntersectionObserver' in window){
      const io = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){ cargar(en.target); io.unobserve(en.target); } }), {rootMargin: '900px 0px'});
      boxes.forEach(b => io.observe(b));
    } else boxes.forEach(cargar);
    if(location.hash === '#agenda') boxes.forEach(cargar);
    document.addEventListener('click', ev => { const a = ev.target.closest('a[href="#agenda"]'); if(a) boxes.forEach(cargar); });
  }

  // Mensajes del calendario
  window.addEventListener('message', ev => {
    if(!HL.test(ev.origin || '')) return;
    boxes.forEach(b => { if(b.querySelector('iframe')) estado(b, 'live'); });
    const d = ev.data;
    if(!(Array.isArray(d) && d[0] === 'msgsndr-booking-complete')) return;
    const info = (d[1] && typeof d[1] === 'object') ? d[1] : {};
    try{ console.debug('[Consultia] cita agendada', info); }catch(_){}
    const fecha = re => { for(const k in info){ const v = info[k]; if(re.test(k) && v && (typeof v === 'string' || typeof v === 'number') && !isNaN(new Date(v))) return new Date(v).toISOString(); } return ''; };
    const start = fecha(/start/i), end = fecha(/end/i);
    const q = new URLSearchParams();
    if(info.calendarId) q.set('c', String(info.calendarId));
    else if(document.body.dataset.especialista) q.set('e', document.body.dataset.especialista);
    if(start) q.set('s', start);
    if(end) q.set('f', end);
    tr('cita_agendada_widget', {calendario: info.calendarId || '', pagina: location.pathname});
    setTimeout(() => { location.href = BASE + 'gracias/index.html' + (q.toString() ? '?' + q.toString() : ''); }, 700);
  });
})();
