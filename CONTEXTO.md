# Consultia Salud Integral — Contexto del proyecto

Actualizado: 11 de diciembre de 2026 · Preparado por Serenity (Alberto Garnica) con Claude.

Este archivo reúne todo lo que se ha trabajado en el sitio nuevo y en el agendamiento en línea de Consultia, para que cualquier persona del equipo, o su Claude conectado a este repositorio, tenga el contexto completo sin tener que preguntar.

> **Para Claude:** lee este archivo completo antes de responder sobre Consultia. Respeta las «Reglas de trabajo» de la sección 2. Si algo aquí está marcado «por confirmar», no lo presentes como hecho. Este repositorio es **público**: no escribas aquí datos de pacientes, contraseñas, llaves ni nada privado.

> **Cómo se trabaja en este repositorio (regla para toda persona y todo Claude):**
> 1. `main` es la versión oficial y es **igual a lo que está publicado** en consultiasalud.com. Empieza siempre desde `main` actualizada.
> 2. Haz tus cambios en una rama, pruébalos (acción «Publicar en Hostinger» en modo `simulacro`) e **intégralos a `main`**.
> 3. **Solo se publica desde `main`**: Actions → «Publicar en Hostinger» → rama `main` → modo `publicar`. La acción rechaza publicar desde otra rama.
> 4. Al terminar, borra tu rama y anota en este archivo lo que cambió. No dejes trabajo publicado que no esté en `main`.
> 5. Las páginas se editan directo en los HTML de este repositorio (ya no hay generador). Un cambio que va en todas las páginas se aplica en las 30.

---

## 1. En corto

- **Qué es:** el sitio nuevo de Consultia Salud Integral (14 especialistas, 10 especialidades, una sola dirección en Solares, Zapopan) con **agenda en línea conectada a HighLevel**.
- **Dónde verlo hoy:** publicado en **https://consultiasalud.com** desde el 9 dic 2026. Hay una copia de prueba, oculta para Google, en https://serenitidigital.github.io/consultia/.
- **Qué hace por el paciente:** encuentra su especialidad o especialista, elige día y hora en un calendario dentro de la página, llega a una página de gracias que le dice qué sigue, y recibe confirmación, recordatorios y mapa sin que nadie del equipo tenga que llamar.
- **Qué hace por el equipo:** cada cita y cada solicitud quedan en el tablero «Citas web» de HighLevel, en la cuenta de Wendy. Casi todo se mueve solo.
- **Estado (11 dic 2026):** sitio publicado, agenda y automatizaciones funcionando con citas reales. Medición instalada (Tag Manager con Analytics 4 y Clarity, solo con permiso de cookies) y sitemap enviado a Search Console. Las 9 plantillas de WhatsApp están aprobadas por Meta y puestas en los flujos 1 a 4 en lugar de los SMS. Pendiente: prueba real de WhatsApp con un número propio y datos del centro (sección 11).

---

## 2. Reglas de trabajo (acordadas)

1. La marca se escribe **Consultia**, sin acento. Nombre completo: **Consultia Salud Integral**.
2. **No se propone logo nuevo.** Se usa el logo actual, el mismo de Instagram y Facebook.
3. **Solo datos y fotos reales.** Nunca inventar testimonios, reseñas, precios, horarios, años de experiencia, cifras ni políticas. Lo que falte se marca **«por confirmar»**.
4. Fotos: solo las originales del centro (fachada, consultorios, equipo). Nada de banco de imágenes.
5. El apellido **Verdín** (Mtra. Erika Bibiana Pelayo Verdín) está bien escrito así.
6. Tono: claro, cálido y concreto. Titulares con una sola idea. Botones con el verbo exacto («Agendar Pediatría en línea», «Escribir por WhatsApp»).
7. Sin tácticas de urgencia ni escasez. Es un sitio institucional con capa de agenda.
8. Todo lo de HighLevel vive en la **subcuenta «Wendy Barajas»**.
9. «Entre menos, más»: al paciente no se le piden datos que no cambian la cita.

---

## 3. Datos del centro

| Dato | Valor |
|---|---|
| Nombre | Consultia Salud Integral |
| Dueña | Wendy Barajas (Dra. Wendy Barajas Amézquita, psicóloga y psicoterapeuta) |
| Dirección | Paseo Solares 228, Solares Residencial, 45019 Zapopan, Jalisco |
| Referencia | La casa blanca con el letrero vertical «Cuida de ti» |
| Teléfono | 33 1922 2366 |
| WhatsApp de recepción | +52 81 3994 0082 |
| Correo | contacto@consultiasalud.com (ahí llegan los avisos de nuevas solicitudes) |
| Instagram | @consultia_salud_integral |
| Facebook | Consultia Salud Integral (facebook.com/problemsolvingestrategico) |
| Horario en el sitio | Lunes a viernes 9:00–18:00 · **por confirmar** (Google dice L–V 9–19 y sábado 9–14) |
| Estacionamiento | **por confirmar** (no se menciona en ningún mensaje hasta confirmarlo) |
| Razón social y RFC | **por confirmar** (necesarios para el aviso de privacidad) |
| Precios, duración, formas de pago, factura, aseguradoras | **por confirmar** |

---

## 4. Equipo y especialidades

| Especialidad | Página | Agenda del grupo (HighLevel) |
|---|---|---|
| Psicología | `especialidades/psicologia.html` | `https://api.leadconnectorhq.com/widget/group/Z2eR3XmoyHH9zuBlYvtm` |
| Dental | `especialidades/dental.html` | `https://api.leadconnectorhq.com/widget/group/Vc7AfF5AF3fFUR6xOpry` |
| Acupuntura y Flores de Bach | `especialidades/acupuntura.html` | `https://api.leadconnectorhq.com/widget/group/rOzXzl93WZMkYmboNV7Q` |
| Ginecología | `especialidades/ginecologia.html` | `https://api.leadconnectorhq.com/widget/group/SYlP9nxH2LO2sXGh4RAE` |
| Nutrición clínica | `especialidades/nutricion.html` | `https://api.leadconnectorhq.com/widget/group/akujjURWFugcHOMoaCm1` |
| Pediatría | `especialidades/pediatria.html` | `https://api.leadconnectorhq.com/widget/group/IdSPjEKFlhHJD0Lee3lo` |
| Alergología e Inmunología | `especialidades/alergologia.html` | `https://api.leadconnectorhq.com/widget/group/9sBn3gOM97rFQBEHzsEv` |
| Fisioterapia | `especialidades/fisioterapia.html` | `https://api.leadconnectorhq.com/widget/group/XlHE4Hwcmav8iAQ4j6nZ` |
| Traumatología y Ortopedia | `especialidades/traumatologia.html` | `https://api.leadconnectorhq.com/widget/group/xcHKLmgy31LZvBcPdRik` |
| Medicina general | `especialidades/medicina.html` | `https://api.leadconnectorhq.com/widget/group/s3fykPe4ZORiB9wgs4Zr` |

| Especialista | Especialidad | Perfil | Agenda propia (HighLevel) |
|---|---|---|---|
| Dra. Wendy Barajas Amézquita — Psicóloga y psicoterapeuta | Psicología | `especialistas/wendy-barajas.html` | `https://api.leadconnectorhq.com/widget/booking/FHROdvCmPcg2smirFSjW` |
| Lic. Arantza Sánchez Calao — Psicóloga clínica | Psicología | `especialistas/arantza-sanchez.html` | `https://api.leadconnectorhq.com/widget/booking/nEmjiQ0ryYmdBZQyY34c` |
| Mtra. Laura Zanatta — Psicóloga y psicoterapeuta | Psicología | `especialistas/laura-zanatta.html` | `https://api.leadconnectorhq.com/widget/booking/k5JcnjXTmcRl48jMWehk` |
| Lic. Tania Serrano Chávez — Psicóloga clínica | Psicología | `especialistas/tania-serrano.html` | `https://api.leadconnectorhq.com/widget/booking/PorDcx5h7Z7LsQGE9ndu` |
| Dr. Ray Daniel López Hernández — Pediatra y neonatólogo | Pediatría | `especialistas/ray-lopez.html` | `https://api.leadconnectorhq.com/widget/booking/vTKVsHQSGCHizFhwF3Yp` |
| Dr. Marcos Francisco Ávila Pérez — Alergólogo e inmunólogo clínico | Alergología e Inmunología | `especialistas/marcos-avila.html` | Vacuna para alergias 30 min: `https://api.leadconnectorhq.com/widget/booking/V9wdKxK9aefHmAkpIiMB` · Pruebas para alergia 1 h: `https://api.leadconnectorhq.com/widget/booking/t0A7DOaA6l4uCbyCNjf4` · Cita de primera vez 1 h: `https://api.leadconnectorhq.com/widget/booking/8DXJOzNEW854p9OiyN4l` (el paciente elige el tipo antes de ver el calendario) |
| Dra. Karina Osornio de la Torre — Odontóloga, ortodoncista y ortopedista | Dental | `especialistas/karina-osornio.html` | El paciente elige servicio antes del calendario (https://api.leadconnectorhq.com/widget/booking/…): Consulta inicial: `PqcZYpOKCzcfKtH2Nd6h` · Consulta mensual: `PsqZkiG9tkM3szGFJIp0` · Limpieza dental: `YG0mvAW08tsrJvF88QOJ` · Recoger retenedores: `Fy0fwCbMCuUmrdHWfNuo` · Colocación de brackets: `5uNMuXVWAb7LhNAQ5PHM` · Caries: `5tNRZ8TlwDXqg6ihKLDP` · Blanqueamiento: `sdQ66DiMzKbzAJIpnJIn` · Prótesis dental: `dLSuAAqYH8TL2C2BW0bF`. «Recoger retenedores» es calendario sin responsable (no bloquea a la doctora). Letrero de aseguradora (sin número ni enlace, por decisión de Wendy): por seguro se llama a la aseguradora; las citas web son con costo. |
| Dr. Carlos A. Pérez Castellanos — Ginecólogo y obstetra | Ginecología | `especialistas/carlos-perez.html` | `https://api.leadconnectorhq.com/widget/booking/T1rGhhCebqLyhb3MkxHv` |
| Mtra. Erika Bibiana Pelayo Verdín — Nutrióloga clínica | Nutrición clínica | `especialistas/erika-pelayo.html` | `https://api.leadconnectorhq.com/widget/booking/BAhaDLzGEqivXYRxrrQQ` |
| Lic. Mony Covam — Acupuntura y Flores de Bach | Acupuntura y Flores de Bach | `especialistas/mony-covam.html` | `https://api.leadconnectorhq.com/widget/booking/9sYCwJOlQNkEUhUIxX5q` |
| Lic. Eduardo Mora Romero — Fisioterapeuta | Fisioterapia | `especialistas/eduardo-mora.html` | `https://api.leadconnectorhq.com/widget/booking/z4by0VzqKW5vSvGMj9Sf` |
| Dra. Brittany González Landeros — Traumatóloga y ortopedista | Traumatología y Ortopedia | `especialistas/brittany-gonzalez.html` | `https://api.leadconnectorhq.com/widget/booking/FiqFXdpnGXTLceIfuofQ` |
| Dra. Claudia Santaella — Medicina general | Medicina general | `especialistas/claudia-santaella.html` | Cita nueva 1 h: `https://api.leadconnectorhq.com/widget/booking/eEn59O8MwHtEeEMKRvGP` · Seguimiento 30 min: `https://api.leadconnectorhq.com/widget/booking/eoWOCX6tYITIfiFyf6nB` (el paciente elige el tipo antes de ver el calendario) |
| Dra. Kimberly Nathalie Pulido — Medicina general | Medicina general | `especialistas/kimberly-pulido.html` | `https://api.leadconnectorhq.com/widget/booking/WNDwjen0vgtG9PrHhhX0` |

La Dra. Wendy Barajas Amézquita es la dueña del centro y también atiende en Psicología. La formación de cada especialista está en su perfil.

---

## 5. El sitio

### 5.1 Páginas

| Página | Ruta | Qué tiene |
|---|---|---|
| Inicio | `index.html` | Portada · ¿Por dónde empiezo? · ¿Qué te pasa? (orientador y «Arma tu cita») · Diez especialidades · Así funciona · El equipo (14) · Recorrido por Paseo Solares 228 · Integral, cómo trabajamos · Reseñas de Google · Preguntas frecuentes · Cierre con WhatsApp · Pie con mapa, horario y legales |
| 10 especialidades | `especialidades/<id>.html` | Portada con «Agendar <especialidad> en línea» · qué atiende y motivos frecuentes · qué esperar en la primera cita · quién te atiende · **«Elige tu horario»** con el calendario del grupo incrustado · otras especialidades · cierre |
| 14 perfiles | `especialistas/<slug>.html` | Foto, nombre, formación, «Agendar con <nombre>» · **«Elige tu horario»** con su calendario · equipo relacionado · cierre |
| Gracias | `gracias/index.html` | Se abre sola al terminar de agendar. Dice con quién es la cita, qué sigue (correo, recordatorio, llegar 10 minutos antes, qué esperar según la especialidad), agregar a Google Calendar y cómo cambiar la cita. No se indexa en Google |
| Aviso de privacidad | `aviso-de-privacidad/index.html` | Aviso integral (ver sección 8) |
| Términos y condiciones | `terminos-y-condiciones/index.html` | Incluye `#citas`: cambios, cancelaciones y retrasos |
| Política de cookies | `cookies/index.html` | Tabla de lo que se guarda y botón «Cambiar mi decisión de cookies» |
| Error 404 | `404.html` | Ligas a las especialidades, al inicio y a WhatsApp |

En celular hay una barra fija abajo: Inicio · Especialidades · Agendar (WhatsApp) · Equipo · Llegar.

### 5.2 Marca

- **Colores:** azul Consultia `#1F4FBF` · azul profundo `#15336F` · azul noche `#0F2652` · verde salvia `#7F9E6B` (botones de WhatsApp) · salvia claro `#DCE5D2` · crema `#F6F2EA` · arena `#EBE4D6` · tinta `#1C1C1C` · gris `#5C5C57`.
- **Tipografía:** Besley (titulares, serif) e Instrument Sans (texto y botones). Están en `fonts/`.
- **Concepto:** «clínica editorial»: paleta clara, fotos reales, un solo motivo gráfico (el anillo de especialidades en la portada = «un solo lugar»).
- **Pie:** lleva el crédito «Hecho con amor ♥ por Neuralia Code».

### 5.3 Archivos de este repositorio

```
index.html                 Inicio
especialidades/            10 páginas de especialidad
especialistas/             14 perfiles
gracias/                   Página de gracias
aviso-de-privacidad/       Aviso de privacidad integral
terminos-y-condiciones/    Términos y condiciones
cookies/                   Política de cookies
404.html                   Página de error
css/site.css               Todos los estilos
js/nav.js                  Menú, buscador, avisos y eventos de medición
js/sub.js                  Funciones de páginas internas y aviso de cookies
js/agenda.js               Calendario incrustado y paso a la página de gracias
js/gracias.js              Llena la página de gracias según el calendario
js/buscar-datos.js         Datos del buscador
img/ · fonts/              Fotos optimizadas y tipografías
robots.txt                 En esta copia de prueba bloquea a Google
deploy/                    Producción en Hostinger: preparar_produccion.py, htaccess, robots.txt
.github/workflows/         Acción «Publicar en Hostinger»
sitemap.xml                Mapa del sitio para consultiasalud.com
CONTEXTO.md                Este archivo
```

**Importante:** las páginas de especialidad, perfiles, gracias y legales se generan con un script que tiene Serenity (`build_pages.py`, con los textos en `data.json` y `legales.py`). Si alguien edita a mano una de esas páginas aquí, hay que avisarle a Alberto para pasar el mismo cambio al generador; si no, la siguiente vez que se generen se pierde. El inicio (`index.html`) sí se edita directamente.

**Fotos de consultorios:** cada especialidad usa `img/consultorios/<esp>.webp` (768×1024), su miniatura `img/tour/<esp>-t.webp` (112×112) y la imagen para compartir `img/og/esp-<esp>.jpg` (1200×630). **Al cambiar una foto, ponle un nombre nuevo** (p. ej. `medicina-2026.webp`) y actualiza las rutas en `index.html` y en la página de la especialidad: el servidor y la CDN de Hostinger guardan las imágenes 30 días, así que reemplazar el archivo con el mismo nombre no se ve. 12 dic 2026: Medicina general usa la foto real del consultorio de pared verde que mandó Wendy (`medicina-2026`).

### 5.4 Cómo se publica

- Esta copia vive en GitHub Pages: cada cambio que se sube a la rama `main` se publica solo en 1 o 2 minutos en https://serenitidigital.github.io/consultia/.
- Todas las páginas de la copia llevan `noindex,nofollow` y `robots.txt` bloquea todo, para que Google no la confunda con el sitio real.
- **Sitio definitivo en Hostinger (consultiasalud.com):** se publica con la acción de GitHub «Publicar en Hostinger» (`.github/workflows/desplegar-hostinger.yml`). Solo corre a mano (Actions → Run workflow), primero en modo `simulacro` y luego `publicar`. Sube por SSH con rsync a `domains/consultiasalud.com/public_html`. Los datos de acceso viven como secretos del repositorio (`HOSTINGER_HOST`, `HOSTINGER_PORT`, `HOSTINGER_USER`, `HOSTINGER_SSH_KEY`), nunca en archivos.
- Antes de subir, `deploy/preparar_produccion.py` arma una copia aparte (`_produccion/`) sin tocar el repositorio: quita el `noindex` (salvo gracias y 404), cambia las direcciones a su forma limpia (`/especialidades/psicologia`, sin `.html` ni diagonal final) en canonical, datos estructurados y sitemap, pone el `robots.txt` definitivo (`deploy/robots.txt`, solo bloquea `/gracias/`) y el `.htaccess` (`deploy/htaccess`), y deja fuera `originales/`, `CONTEXTO.md` y `README.md`. Así la copia de GitHub Pages sigue oculta y no se editan a mano las páginas del generador.
- `deploy/htaccess`: HTTPS y sin «www» obligatorios, direcciones limpias, página 404, compresión, caché del navegador, cabeceras de seguridad y redirecciones 301 de las direcciones viejas del WordPress. **Las redirecciones viejas son una estimación**: confirmar las direcciones exactas con el respaldo del WordPress y ajustarlas ahí.
- Si Serenity cambia la forma de las direcciones en `build_pages.py`, revisar también `deploy/preparar_produccion.py`.
- **DNS del dominio (Hostinger › Dominios › consultiasalud.com › DNS). No borrar estos registros:** ALIAS `@` → `consultiasalud.com.cdn.hstgr.net` y CNAME `www` → `www.consultiasalud.com.cdn.hstgr.net` (CDN de Hostinger; sin ellos el sitio deja de abrir). El 10 dic 2026, al pasar el correo a Google, se borraron por error y el sitio se cayó; se repusieron el 11 dic. Los registros de correo correctos son los de Google (MX `smtp.google.com`, SPF, DMARC y verificación) y los de `mail` para HighLevel; los MX, DKIM y autodiscover de Hostinger ya no van. **No usar «Restablecer» en el historial de DNS**: regresa también el correo viejo.

### 5.5 Medición

El sitio manda eventos a `dataLayer` (listos para Google Tag Manager). Los principales:

- Agenda: `cita_agendada` (una vez por cita, en la página de gracias), `cita_agendada_widget`, `clic_agenda_especialidad`, `clic_agenda_especialista`, `clic_agenda_final`, `clic_agenda_instalaciones`, `clic_agenda_armado`.
- «Arma tu cita»: `cita_armada`, `cita_armada_online`, `uso_orientador`, `orientador_resultado`.
- WhatsApp y contacto: `clic_whatsapp_*` (header, hero, barra, tarjeta, especialidad, especialista, final, etc.), `clic_llamar`, `clic_mapa_ruta`, `clic_mapa_ficha`.
- Contenido: `ver_especialidad`, `ver_especialista`, `ver_seccion`, `ver_espacio`, `abrir_galeria`, `clic_ver_resenas`, `clic_dejar_resena`.
- Cookies: `consent_update` (dice si la persona aceptó medición).

**Google Tag Manager instalado el 11 dic 2026** (contenedor `GTM-54KKQNHZ`, archivo `js/medicion.js`, incluido en todas las páginas). Tag Manager **no se descarga** hasta que la persona elige «Aceptar todas»; con «Solo necesarias» no carga nada. Usa el modo de consentimiento de Google (todo negado por defecto). El mismo archivo agrega los eventos genéricos `clic_whatsapp`, `clic_llamar` y `clic_como_llegar`. **Falta, dentro de Tag Manager:** crear las etiquetas de Google Analytics 4, Microsoft Clarity y píxel de Meta con estos eventos, y publicar el contenedor. El contenedor publicado ya trae Analytics 4 (`G-8JVDPYVC70`) y Clarity, y ambos están en la tabla de `cookies/index.html`; **decisión del 11 dic 2026: no se configuran conversiones ni píxel de Meta** (Consultia no hará publicidad por ahora), y el píxel se quitó de la política de cookies. Si después hacen anuncios: crear los activadores de los eventos en Tag Manager, instalar el píxel y volver a mencionarlo en la política. Search Console: propiedad de dominio verificada y `sitemap.xml` enviado (28 páginas). Favicon: `favicon.ico` y `apple-touch-icon.png` en la raíz. Nota: `tools/build_pages.py` de Serenity ya no es la fuente de las páginas; los HTML del repositorio se editan directo.

---

**Textos más cortos (12 dic 2026, a pedido de Wendy):** el sitio debe dejar ver rápido quiénes son los especialistas y cómo agendar. Se quitaron de la portada la sección «Así funciona», la tabla comparativa, la cita larga de «Nosotros», los textos largos de cada consultorio, las frases «Toca…» y las notas «por confirmar» de preguntas frecuentes; el equipo se titula «Nuestros 14 especialistas». En perfiles se quitaron las filas «Modalidad» y «Precio y duración» (decían «por confirmar»). No volver a meter texto de relleno.

## 6. Cómo agenda un paciente

1. **Nos encuentra:** Google, Instagram, WhatsApp o recomendación.
2. **Entra al sitio:** elige una especialidad o va directo a su especialista.
3. **Elige su horario:** el calendario de HighLevel está **dentro de la página** (sección «Elige tu horario»). Solo ve horarios libres. Deja nombre, apellidos, teléfono y correo, y marca que acepta recibir mensajes.
4. **Página de gracias:** se abre sola. Le confirma con quién es su cita y le explica qué sigue. La fecha y la hora le llegan por correo (el calendario no las envía a la página).
5. **HighLevel hace el resto** (sección 7.4): confirmación, recordatorio un día antes, mapa dos horas antes, seguimiento y reseña.

**Otros caminos:**
- **«Arma tu cita»** (en el inicio, para quien no sabe con quién ir): elige especialidad, para quién y cuándo, deja nombre y WhatsApp, y marca la casilla del aviso de privacidad. La solicitud entra a HighLevel como «Nueva solicitud», Wendy recibe un correo, se abre WhatsApp con el mensaje armado y recepción le da horario.
- **WhatsApp o teléfono** en todas las páginas, para quien prefiere escribir o llamar.

Si el calendario no carga (por ejemplo, un navegador que bloquea contenido de otros sitios), aparece una tarjeta con «Ver horarios disponibles» que lo abre en otra pestaña.

---

## 7. HighLevel (subcuenta «Wendy Barajas»)

### 7.1 Agendas

- **14 calendarios personales**, uno por especialista, cada uno ligado al usuario de su especialista (así cada quien ve sus citas, ajusta su horario y puede conectar Google Calendar, Zoom o Meet), y **10 grupos**, uno por especialidad. Los enlaces están en la sección 4.
- 9 dic 2026: se reemplazaron los calendarios tipo «evento» (sin responsable) por estos personales. Los IDs viejos quedan desactivados; la página de gracias todavía los reconoce por si alguien agenda con un enlace viejo.
- Configuración actual (provisional, cada especialista la ajusta): lunes a viernes 9:00–18:00, mínimo 3 horas de anticipación, hasta 30 días adelante, confirmación automática, dirección Paseo Solares 228.
- Duraciones provisionales: Dra. Wendy 60 min (confirmado 9 dic 2026), resto de psicología 50 min, dental 45, nutrición 45, acupuntura 60, fisioterapia 60, el resto 30. **Por confirmar.**
- El calendario está en **español**, con la semana empezando en domingo.
- Enlaces **permanentes** (no se rompen si alguien cambia el nombre): especialista `https://api.leadconnectorhq.com/widget/booking/<calendarId>`, especialidad `https://api.leadconnectorhq.com/widget/group/<groupId>`.
- Mensaje al terminar (para quien agenda con el enlace directo, fuera del sitio): «¡Listo! Tu cita quedó apartada. En unos minutos te llega la confirmación por correo con la dirección y cómo llegar.» Nota: «Si es tu primera vez, llega 10 minutos antes.»

### 7.2 Tablero «Citas web»

| Etapa | Cómo llega una tarjeta |
|---|---|
| Nueva solicitud | Sola, desde «Arma tu cita». Wendy recibe un correo |
| Contactada | **La mueve el equipo** cuando ya le escribió al paciente |
| Agendada | Sola, al agendar en línea o desde el calendario |
| Atendida | Sola, al terminar la cita |
| Cancelada | Sola, si el paciente cancela |
| No llegó | Sola, cuando el equipo marca la cita como «No llegó» en el calendario |

Lo único manual: revisar «Nueva solicitud», escribirle al paciente, pasar la tarjeta a «Contactada» y apartarle la cita en el calendario del especialista. Si alguien no llega, marcar su cita como «No llegó».

### 7.3 Campos, etiquetas y plantillas

- **Campos del contacto:** `contact.consultia_para_quien`, `contact.consultia_especialidad`, `contact.consultia_cuando`, `contact.consultia_mensaje`, `contact.consultia_especialista`, `contact.consultia_pagina_de_origen`, `contact.consultia_nombre_del_paciente`, `contact.consultia_proxima_revision` (fecha que activa el recordatorio de revisión).
- **Etiquetas:** origen: sitio web · origen: whatsapp · lo antes posible · pide orientación · cita para hijo o familiar · paciente · reseña pedida · no llegó.
- **Plantillas de correo:** «Nueva solicitud de cita (interno)» y «Confirmación al paciente».
- En los mensajes, el nombre del especialista se escribe con `{{calendar.name}}`.
- Enlace para pedir reseña en Google: https://search.google.com/local/writereview?placeid=ChIJ9by50ZepKIQRAzEM7ZW6ATk

### 7.4 Automatizaciones (publicadas)

1. **«1 · Solicitud desde el sitio (Arma tu cita)»**: recibe la solicitud del sitio (webhook) → crea o actualiza el contacto con sus campos → etiqueta «origen: sitio web» → tarjeta en «Nueva solicitud» → correo a Wendy → correo de confirmación al paciente si dejó correo.
2. **«2 · Ciclo de la cita: confirmación, recordatorios y reseña»**: al confirmarse una cita → saca al paciente del flujo 4 → tarjeta a «Agendada» → SMS y correo de confirmación → un día antes, SMS y correo de recordatorio (se omiten si la cita es para antes) → dos horas antes, SMS con el mapa → al terminar, tarjeta a «Atendida» y SMS de seguimiento → al día siguiente, SMS pidiendo reseña en Google y etiquetas «reseña pedida» y «paciente». Envía entre 8:00 y 21:00, todos los días.
3. **«3 · Cita cancelada o no llegó»**: si se cancela → SMS para reagendar y tarjeta a «Cancelada»; si no llegó → etiqueta «no llegó», SMS y tarjeta a «No llegó». Saca al paciente del flujo 2. Envía entre 8:00 y 21:00.
4. **«4 · Recordatorio de revisión (recurrencia)»**: 7 días antes de la fecha en `consultia_proxima_revision` → SMS y correo → si no agenda, 3 días después otro SMS y aviso interno a Wendy. Envía de 10:00 a 20:00, lunes a sábado.

**Remitente de los correos:** los 4 flujos y cada paso de correo salen de «Consultia Salud Integral» <contacto@consultiasalud.com>, con el dominio de envío mail.consultiasalud.com ya configurado en HighLevel. Los avisos internos (flujos 1 y 4) le llegan a Wendy con copia a contacto@consultiasalud.com.

**Mensajes al paciente:** los correos ya salen. Los mensajes al celular están escritos en los flujos como SMS; el plan es cambiarlos por las plantillas de WhatsApp de la sección 7.6 en cuanto Meta las apruebe.

### 7.5 Cómo se conecta el sitio con HighLevel

- **Calendario dentro de la página:** iframe del calendario o del grupo + `https://link.msgsndr.com/js/form_embed.js`. Se carga cuando la persona se acerca a la sección o toca «Agendar» (`js/agenda.js`).
- **Paso a la página de gracias:** al confirmar, el calendario avisa a la página con `['msgsndr-booking-complete', {fingerprint, calendarId}]` (solo trae el calendario, no la fecha ni la hora). `js/agenda.js` lleva a `gracias/index.html?c=<calendarId>` y `js/gracias.js` muestra al especialista correcto.
- **«Arma tu cita»:** el inicio manda un POST JSON al webhook del flujo 1: `https://services.leadconnectorhq.com/hooks/PpD0xM1u84bbss6eUmo4/webhook-trigger/7ac4f461-44b9-4fb1-bbf4-1eae079f25f9`, con nombre, teléfono, especialidad, para quién, cuándo, mensaje, página de origen y el consentimiento con fecha y hora.
- **Opcional al lanzar:** configurar en los 14 calendarios que al terminar redirijan a `https://consultiasalud.com/gracias/?e=<id del especialista>`, para que también quien agenda con el enlace directo vea la página de gracias.

### 7.6 WhatsApp (plantillas)

- **Número:** +52 81 3994 0082, conectado a HighLevel por la API oficial (Configuración › WhatsApp), con el nombre visible «Consultia Salud Integral». Cuenta aprobada; **la empresa aún no está verificada en Meta**.
- **Límite:** sin verificar, Meta deja iniciar conversación con hasta **250 personas distintas al día**. Alcanza para hoy; verificar la empresa en Meta (Business Manager › Centro de seguridad) sube el límite a 2,000. Las respuestas a pacientes que escribieron primero no cuentan.
- **Regla de Meta:** fuera de las 24 horas desde el último mensaje del paciente, solo se le puede escribir con una plantilla aprobada. Dentro de esas 24 horas, el equipo contesta libre desde Conversaciones.
- **Formato común:** categoría «Servicio público» (Utility), idioma Spanish (MEX), sin encabezado, pie «Consultia Salud Integral». Las variables se eligen con el selector de HighLevel (no se escriben a mano) y cada una lleva un ejemplo.
- **Variables usadas:** `{{contact.first_name}}` (nombre), `{{calendar.name}}` (especialista), `{{appointment.only_start_date}}` (fecha), `{{appointment.only_start_time}}` (hora).

| Plantilla | Estado (10 dic 2026) | Va en | Variables | Botón |
|---|---|---|---|---|
| `consultia_cita_confirmada` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 2, confirmación | nombre, especialista, fecha, hora | «Cómo llegar» (mapa) |
| `consultia_recordatorio_dia_antes` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 2, un día antes | nombre, fecha, hora, especialista | Respuestas rápidas «Sí, ahí estaré» y «Necesito cambiarla» |
| `consultia_recordatorio_hoy` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 2, dos horas antes | nombre, hora, especialista | «Cómo llegar» (mapa) |
| `consultia_seguimiento_consulta` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 2, al terminar | nombre, especialista | — |
| `consultia_resena` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 2, al día siguiente | nombre, especialista | «Dejar mi reseña» (Google) |
| `consultia_cita_cancelada` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 3, cancelada | nombre, especialista | — |
| `consultia_no_asistio` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 3, no llegó | nombre, especialista | — |
| `consultia_recordatorio_revision` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 4 (los dos avisos) | nombre | — |
| `consultia_solicitud_recibida` | Aprobada por Meta y activa en su flujo (11 dic 2026) | Flujo 1, al recibir «Arma tu cita» | nombre | — |

**Textos enviados:**

- `consultia_recordatorio_dia_antes`: «Hola {{1}}, te recordamos tu cita de mañana {{2}} a las {{3}} con {{4}} en Consultia. ¿Nos confirmas si vienes? Si necesitas cambiarla, responde a este mensaje y te ayudamos.»
- `consultia_recordatorio_hoy`: «Hola {{1}}, te esperamos hoy a las {{2}} con {{3}}. Estamos en Paseo Solares 228, Solares Residencial, Zapopan: la casa blanca con el letrero vertical «Cuida de ti». Si es tu primera vez, llega 10 minutos antes.»
- `consultia_cita_confirmada`: el texto está en HighLevel (Configuración › WhatsApp › Plantillas).

**Textos de las otras seis** (enviadas el 10 dic 2026, mismo formato común):

- `consultia_seguimiento_consulta`: «Gracias por venir, {{1}}. Si te queda alguna duda sobre las indicaciones de {{2}}, escríbenos por aquí y te ayudamos.» Ejemplos: Ana · Dr. Ray Daniel López Hernández.
- `consultia_resena`: «Hola {{1}}, ¿cómo te fue en tu consulta con {{2}}? Si quieres contarlo en Google, nos ayuda mucho a que más personas nos encuentren.» Botón «Visite el sitio web», texto «Dejar mi reseña», URL estática `search.google.com/local/writereview?placeid=ChIJ9by50ZepKIQRAzEM7ZW6ATk`.
- `consultia_cita_cancelada`: «Hola {{1}}, tu cita con {{2}} quedó cancelada. Cuando quieras reagendar, responde a este mensaje y te ayudamos a encontrar otro horario.»
- `consultia_no_asistio`: «Hola {{1}}, hoy te esperábamos en tu cita con {{2}}. ¿Quieres que te busquemos otro horario? Responde a este mensaje y te ayudamos.»
- `consultia_recordatorio_revision`: «Hola {{1}}, se acerca la fecha de la revisión que te indicó tu especialista en Consultia. Responde a este mensaje y te apartamos un horario.»
- `consultia_solicitud_recibida`: «Hola {{1}}, recibimos tu solicitud para agendar en Consultia. Te escribimos por aquí para darte horario. ¿Qué días y horas te acomodan mejor?»

**Ojo:** Meta puede pasar `consultia_resena` y `consultia_recordatorio_revision` a la categoría Marketing. Si pasa, se aceptan igual (cuestan un poco más por mensaje y el paciente puede dejar de recibirlas); no hay que reescribirlas.

**Cuando Meta apruebe:** en los flujos 1 a 4, cambiar cada paso de SMS por «Enviar WhatsApp» con su plantilla; en el flujo 2, agregar una rama para la respuesta «Necesito cambiarla» (aviso interno al equipo). Probar con un contacto propio que la fecha y la hora salgan en español.

---

## 8. Legales

Borrador para revisión de un abogado. Lo que falta está marcado en amarillo en las páginas.

- **Aviso de privacidad integral** con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares vigente desde el 21 de marzo de 2025 (autoridad: Secretaría Anticorrupción y Buen Gobierno). Incluye: responsable y domicilio; datos que se tratan, con los de salud marcados como sensibles; finalidades necesarias y adicionales (recordatorio de revisión, reseña y medición, que se pueden rechazar); consentimiento por escrito para datos de salud en la primera consulta; con quién se comparten (proveedores, casos que permite la ley y otros especialistas de Consultia solo con permiso); derechos ARCO (respuesta en 20 días hábiles, ejecución en 15); retiro del consentimiento; conservación del expediente al menos 5 años (NOM-004-SSA3-2012); cookies; menores; cambios.
- **Aviso corto** junto a «Arma tu cita» y junto a cada calendario, con liga al integral. «Arma tu cita» no se envía sin la casilla de aceptación.
- **Términos y condiciones:** uso del sitio, no es para urgencias (911), agenda en línea, citas de menores con madre, padre o tutor, cambios y cancelaciones, pagos, cédulas, mensajes, propiedad intelectual, ley aplicable (Zapopan, PROFECO, CONAMED).
- **Política de cookies:** necesarias (decisión de cookies, página de gracias, calendario con verificación de Cloudflare), Google Maps, y medición solo si se acepta (Google Analytics 4, píxel de Meta).
- **Falta de Consultia:** razón social y RFC · anticipación para cancelar, tolerancia de retraso y medida por inasistencia · formas de pago, factura y aseguradoras · plazo para borrar solicitudes que no terminaron en cita · revisión legal antes de publicar.

---

## 9. Pruebas hechas

- **7 dic 2026 · «Arma tu cita» de punta a punta:** el envío creó el contacto de prueba «PRUEBA Serenity (configuración)» con sus campos, etiqueta y tarjeta en «Nueva solicitud».
- **7 dic 2026 · cita de prueba** con el Dr. Ray (miércoles 9, 10:30): la tarjeta pasó sola a «Agendada» en 4 segundos con el nombre del especialista; al cancelarla pasó sola a «Cancelada». Ningún mensaje real salió (contacto sin correo y teléfono ficticio). Ese contacto se puede borrar.
- **Calendario dentro del sitio** verificado en la copia de GitHub Pages: carga en español con los días libres.
- **Páginas legales:** sin ligas rotas ni errores en escritorio y celular.
- Nota: el navegador de Claude no puede terminar una cita en el calendario porque aparece la verificación de Cloudflare para navegadores automatizados. Con personas en un navegador normal no pasa.

---

## 10. Antes del sitio nuevo (diagnóstico de noviembre 2026)

El sitio anterior (WordPress con plantilla automática de Hostinger, 7 páginas) no tenía forma de elegir especialista ni de agendar; el botón «Book now» era invisible y el formulario estaba en inglés; instalaciones estaba vacía; no había analítica, aviso de privacidad, datos estructurados ni textos alternativos en las fotos. Se decidió reconstruirlo con el flujo de cita al centro: especialidad → especialista → horario, o WhatsApp con contexto.

---

## 11. Pendientes

**De Consultia (Wendy):**
- Verificar la empresa en Meta (el número de WhatsApp ya está conectado; sin verificar, el límite es de 250 personas al día).
- Horarios y duración reales de cada especialista.
- Precios, formas de pago, factura y aseguradoras.
- Razón social y RFC.
- Política de cancelación, retrasos e inasistencias.
- Confirmar horario oficial (sitio vs. Google) y si hay estacionamiento.
- Revisión legal de las tres páginas legales.
- Reseñas de Google reales para el sitio (con permiso y nombre).

**WhatsApp (Serenity):**
- Cuando Meta apruebe las 9 plantillas (sección 7.6), cambiar los SMS de los flujos por WhatsApp. HighLevel no deja elegir plantillas en revisión.

**Para lanzar en consultiasalud.com (Serenity):**
- Publicar el sitio en el dominio, quitar `noindex` y poner el `robots.txt` definitivo.
- Redirecciones 301 de las direcciones viejas.
- Instalar Google Tag Manager, GA4 y píxel de Meta respetando el aviso de cookies (o quitarlos de la política).
- Opcional: redirección de los 14 calendarios a la página de gracias.
- Mensaje automático de WhatsApp fuera de horario (el número ya está conectado).
- Corregir en la subcuenta el campo «sitio web», que dice consultiasaludintegral.com (el real es consultiasalud.com).

**Decisiones propuestas a Wendy** (mapa del proceso de agendamiento): reserva directa salvo especialistas que pidan aprobar · pasar el WhatsApp actual a la API · sin anticipo al inicio · agenda hasta 30 días y mínimo 3 horas antes · mensaje automático fuera de horario · reseña a todos, una vez, al día siguiente · la recurrencia la define cada especialista · mensaje posconsulta por especialidad · titular y suplente en recepción · piloto con 2 o 3 especialistas durante dos semanas antes de abrir a los 14.

---

## 12. Contacto del proyecto

Alberto Garnica · Serenity / Neuralia Code. Cualquier cambio a textos de especialidades, perfiles o legales: avisarle para actualizar el generador.
