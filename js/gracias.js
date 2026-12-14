/* Consultia — página de gracias después de agendar en línea.
   Lee ?c=<calendario> o ?e=<especialista> y, si el calendario la envió, ?s=<inicio ISO>.
   Sin datos, la página sigue completa y genérica. */
(function(){
  const D = window.CONSULTIA_CITA || {team:{}, spec:{}, cal:{}};
  const params = new URLSearchParams(location.search || location.hash.replace(/^#/, ''));
  let id = params.get('e') || '';
  const c = params.get('c') || '';
  if(!id && c && D.cal[c]) id = D.cal[c];
  if(!id){ try{ const g = JSON.parse(sessionStorage.getItem('consultia-cita') || 'null'); if(g && g.e) id = g.e; }catch(_){} }
  const t = D.team[id] || null;
  const sp = t ? D.spec[t.esp] : null;
  const $ = s => document.getElementById(s);
  const TZ = 'America/Mexico_City';

  if(t){
    $('gTitle').textContent = 'Tu cita con ' + t.first + ' quedó agendada';
    $('gName').textContent = t.name;
    $('gRole').textContent = t.role + (sp && !t.role.toLowerCase().includes(sp.name.toLowerCase()) ? ' · ' + sp.name : '');
    const img = $('gFoto'); img.src = '../' + t.foto; img.alt = t.name;
    const [fx, fy] = t.cara || [.5, .3];
    img.style.objectPosition = Math.round(fx * 100) + '% ' + Math.round(Math.min(1, fy * 1.1) * 100) + '%';
    $('gWho').hidden = false;
    $('gWa').href = 'https://wa.me/528139940082?text=' + encodeURIComponent('Hola, acabo de agendar en línea una cita con ' + t.name + ' y necesito cambiarla. Vengo de la web.');
    if(sp && sp.durante){
      $('gDurante').textContent = sp.durante;
      if(sp.despues) $('gDespues').textContent = 'Después: ' + sp.despues;
      $('gStep4').hidden = false;
    }
  }

  // Fecha y hora (solo si el calendario la envió)
  const s = params.get('s');
  const ini = s ? new Date(s) : null;
  if(ini && !isNaN(ini)){
    const dia = new Intl.DateTimeFormat('es-MX', {weekday:'long', day:'numeric', month:'long', timeZone: TZ}).format(ini);
    const hora = new Intl.DateTimeFormat('es-MX', {hour:'numeric', minute:'2-digit', timeZone: TZ}).format(ini);
    $('gWhen').textContent = dia.charAt(0).toUpperCase() + dia.slice(1) + ', ' + hora;
    const f = params.get('f') ? new Date(params.get('f')) : null;
    const fin = (f && !isNaN(f) && f > ini) ? f : new Date(ini.getTime() + (((D.calMin || {})[c]) || (t && t.min) || 50) * 60000);
    const z = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const titulo = 'Cita en Consultia' + (t ? ' con ' + t.name : '');
    const lugar = 'Consultia Salud Integral, Paseo Solares 228, Solares Residencial, 45019 Zapopan, Jal.';
    const detalle = 'Si necesitas cambiar tu cita, escríbenos por WhatsApp al +52 81 3994 0082 o llama al 33 1922 2366.';
    const g = $('gCalBtn');
    g.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(titulo) + '&dates=' + z(ini) + '/' + z(fin) + '&location=' + encodeURIComponent(lugar) + '&details=' + encodeURIComponent(detalle);
    g.hidden = false;
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Consultia//Citas//ES','BEGIN:VEVENT','UID:' + z(ini) + '-' + (id || 'cita') + '@consultiasalud.com','DTSTAMP:' + z(new Date()),'DTSTART:' + z(ini),'DTEND:' + z(fin),'SUMMARY:' + titulo,'LOCATION:' + lugar.replace(/,/g, '\\,'),'DESCRIPTION:' + detalle.replace(/,/g, '\\,'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
    try{
      const a = $('gIcs');
      a.href = URL.createObjectURL(new Blob([ics], {type: 'text/calendar'}));
      a.download = 'cita-consultia.ics';
      a.hidden = false;
    }catch(_){}
  }

  // Conversión: una sola vez por cita (si recargan la página no se cuenta doble)
  const clave = 'consultia-cita-medida:' + (c || id) + ':' + (s || '');
  let ya = false; try{ ya = sessionStorage.getItem(clave) === '1'; sessionStorage.setItem(clave, '1'); }catch(_){}
  if(!ya && typeof window.track === 'function') window.track('cita_agendada', {especialista: id || 'sin dato', especialidad: t ? t.esp : 'sin dato', calendario: c || ''});

  // Si el calendario abrió esta página dentro de su recuadro, se lleva a la ventana completa (mismo sitio)
  try{ if(window.top !== window.self && window.top.location.host === location.host) window.top.location.href = location.href; }catch(_){}
})();
