/* Consultia — comportamiento compartido de las páginas de especialidad y de especialista */
document.documentElement.classList.add('js');
(function(){
  const WA = '528139940082';
  const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
  window.track = function(ev, data){ try{ window.dataLayer = window.dataLayer || []; window.dataLayer.push(Object.assign({event: ev}, data || {})); }catch(e){} };

  // WhatsApp con mensaje prellenado: data-wa-text tiene el mensaje
  document.querySelectorAll('[data-wa-text]').forEach(a => { a.href = waLink(a.getAttribute('data-wa-text')); });
  document.addEventListener('click', e => { const el = e.target.closest('[data-event]'); if(el) track(el.getAttribute('data-event'), {label: el.textContent.trim().slice(0,60), pagina: location.pathname}); });

  // Encabezado
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => header && header.classList.toggle('scrolled', window.scrollY > 10), {passive:true});

  // Menú móvil
  const menu = document.getElementById('mobileMenu');
  const openMenu = () => { menu.classList.add('open'); menu.setAttribute('aria-hidden','false'); document.body.classList.add('no-scroll'); };
  const closeMenu = () => { menu.classList.remove('open'); menu.setAttribute('aria-hidden','true'); document.body.classList.remove('no-scroll'); };
  const ob = document.querySelector('[data-menu-open]'); if(ob) ob.addEventListener('click', openMenu);
  document.querySelectorAll('[data-menu-close]').forEach(b => b.addEventListener('click', closeMenu));

  // Avisos legales
  const LEGAL = window.CONSULTIA_LEGAL || {};
  const modal = document.getElementById('modal');
  const openModal = k => { const m = LEGAL[k]; if(!m || !modal) return; document.getElementById('modalTitle').textContent = m[0]; document.getElementById('modalBody').innerHTML = m[1]; modal.classList.add('show'); document.body.classList.add('no-scroll'); };
  const closeModal = () => { if(modal){ modal.classList.remove('show'); document.body.classList.remove('no-scroll'); } };
  document.querySelectorAll('[data-modal-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openModal(a.dataset.modalOpen); }));
  document.querySelectorAll('[data-modal-close]').forEach(b => b.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if(e.key === 'Escape'){ closeMenu(); closeModal(); } });

  // Cookies (misma decisión que en la portada)
  const box = document.getElementById('cookie'); let saved = null;
  try{ saved = localStorage.getItem('consultia-cookies'); }catch(e){}
  const apply = v => track('consent_update', {analytics: v === 'all', ads: v === 'all'});
  if(box){
    if(saved) apply(saved); else box.classList.add('show');
    box.querySelectorAll('[data-consent]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.consent; try{ localStorage.setItem('consultia-cookies', v); }catch(e){} box.classList.remove('show'); apply(v); }));
  }
  // Política de cookies: «Cambiar mi decisión» vuelve a mostrar el aviso
  document.querySelectorAll('[data-cookie-reset]').forEach(b => b.addEventListener('click', () => {
    try{ localStorage.removeItem('consultia-cookies'); }catch(e){}
    apply('necessary');
    if(box){ box.classList.add('show'); const f = box.querySelector('[data-consent]'); if(f) f.focus(); }
  }));

  // Vista de página
  const v = document.body.dataset;
  if(v.especialidad) track('ver_especialidad', {especialidad: v.especialidad, origen: 'pagina'});
  if(v.especialista) track('ver_especialista', {especialista: v.especialista, especialidad: v.esp});
})();
