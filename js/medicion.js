/* Consultia — medición con Google Tag Manager, solo con permiso.
   Tag Manager (y todo lo que cargue: Analytics, Clarity, píxel) NO se descarga
   hasta que la persona elige «Aceptar todas» en el aviso de cookies.
   Los eventos del sitio (track → dataLayer) se guardan en la página y
   Tag Manager los lee al cargar. Nunca se envía lo que la persona escribe. */
(function(){
  var ID = 'GTM-54KKQNHZ';
  var NO = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied'};
  var SI = {ad_storage:'granted', ad_user_data:'granted', ad_personalization:'granted', analytics_storage:'granted'};
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  gtag('consent', 'default', NO);
  var cargado = false;
  function aceptar(){
    gtag('consent', 'update', SI);
    if(cargado) return; cargado = true;
    window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + ID;
    document.head.appendChild(s);
  }
  function rechazar(){ gtag('consent', 'update', NO); }
  var v = null; try{ v = localStorage.getItem('consultia-cookies'); }catch(e){}
  if(v === 'all') aceptar();
  document.addEventListener('click', function(e){
    var t = e.target && e.target.closest ? e.target : null; if(!t) return;
    var b = t.closest('[data-consent]');
    if(b){ if(b.getAttribute('data-consent') === 'all') aceptar(); else rechazar(); return; }
    if(t.closest('[data-cookie-reset]')){ rechazar(); return; }
    // Clics de contacto (solo el tipo de enlace y la página, nunca texto escrito)
    var a = t.closest('a[href]'); if(!a) return;
    var h = a.getAttribute('href') || '', ev = '';
    if(/wa\.me|api\.whatsapp\.com/.test(h)) ev = 'clic_whatsapp';
    else if(/^tel:/.test(h)) ev = 'clic_llamar';
    else if(/google\.[^/]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/.test(h)) ev = 'clic_como_llegar';
    if(ev) window.dataLayer.push({event: ev, pagina: location.pathname});
  }, true);
})();
