#!/usr/bin/env python3
"""Actualiza en index.html la calificación y el número de reseñas de Google.

Lee los datos del lugar «Consultia Salud Integral» con Google Places API (New)
y cambia solo tres cosas de index.html:
  1. const RATING = { valor, total, consulta }   (lo que pinta la sección Reseñas)
  2. el texto fijo de la tarjeta de la portada («136 reseñas en Google»)
  3. su aria-label («Calificación de 5.0 con 136 reseñas…»)

Con --con-resenas también llena const REVIEWS con las reseñas que Google
entregue (hasta 5, tal como las escribieron, con nombre y fecha). Va apagado:
CONTEXTO.md pide permiso antes de publicar reseñas textuales con nombre.

Necesita la variable de entorno GOOGLE_PLACES_API_KEY.
Sale con código 0 y escribe «cambio=si|no» en $GITHUB_OUTPUT si existe.

Uso:  python3 scripts/actualizar_resenas.py [--con-resenas] [--prueba datos.json]
"""
import datetime
import json
import os
import pathlib
import re
import sys
import urllib.request

RAIZ = pathlib.Path(__file__).resolve().parent.parent
INDEX = RAIZ / "index.html"
PLACE_ID = "ChIJ9by50ZepKIQRAzEM7ZW6ATk"  # Consultia Salud Integral, Paseo Solares 228
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
         "agosto", "septiembre", "octubre", "noviembre", "diciembre"]


def pedir_a_google(con_resenas):
    llave = os.environ.get("GOOGLE_PLACES_API_KEY", "").strip()
    if not llave:
        sys.exit("Falta el secreto GOOGLE_PLACES_API_KEY.")
    campos = "rating,userRatingCount" + (",reviews" if con_resenas else "")
    req = urllib.request.Request(
        f"https://places.googleapis.com/v1/places/{PLACE_ID}?languageCode=es",
        headers={"X-Goog-Api-Key": llave, "X-Goog-FieldMask": campos})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        detalle = e.read().decode("utf-8", "replace")[:500]
        sys.exit(f"Google respondió {e.code}: {detalle}")


def js(s):
    """Texto como cadena de JavaScript entre comillas simples."""
    return "'" + s.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ").replace("\r", "").replace("</", "<\\/") + "'"


def fecha_es(iso):
    try:
        d = datetime.datetime.fromisoformat(iso.replace("Z", "+00:00"))
        return f"{MESES[d.month - 1]} {d.year}"
    except Exception:
        return ""


def main():
    args = sys.argv[1:]
    con_resenas = "--con-resenas" in args
    if "--prueba" in args:
        datos = json.loads(pathlib.Path(args[args.index("--prueba") + 1]).read_text(encoding="utf-8"))
    else:
        datos = pedir_a_google(con_resenas)

    total = datos.get("userRatingCount")
    valor = datos.get("rating")
    if not isinstance(total, int) or total <= 0 or not isinstance(valor, (int, float)):
        sys.exit(f"Google no devolvió calificación ni total válidos: {json.dumps(datos)[:300]}")
    valor = f"{valor:.1f}"

    html = INDEX.read_text(encoding="utf-8")
    original = html

    m = re.search(r"const RATING = \{ valor:'([^']*)', total:(\d+), consulta:'([^']*)' \};", html)
    if not m:
        sys.exit("No encontré «const RATING» en index.html.")
    mismo = m.group(1) == valor and int(m.group(2)) == total
    hoy = datetime.date.today()
    consulta = m.group(3) if mismo else f"{MESES[hoy.month - 1]} de {hoy.year}"
    html = html.replace(m.group(0), f"const RATING = {{ valor:'{valor}', total:{total}, consulta:'{consulta}' }};", 1)

    html = re.sub(r'(<b id="heroRatingTotal">)\d+( reseñas en Google</b>)', rf"\g<1>{total}\g<2>", html, count=1)
    html = re.sub(r'(aria-label="Calificación de )[\d.]+ con \d+( reseñas en Google)',
                  rf"\g<1>{valor} con {total}\g<2>", html, count=1)

    if con_resenas:
        filas = []
        for r in datos.get("reviews", []):
            texto = (r.get("originalText") or r.get("text") or {}).get("text", "").strip()
            nombre = (r.get("authorAttribution") or {}).get("displayName", "").strip()
            estrellas = r.get("rating")
            if not texto or not nombre or not isinstance(estrellas, int):
                continue
            filas.append("  { nombre:%s, fecha:%s, estrellas:%d, texto:%s }" % (
                js(nombre), js(fecha_es(r.get("publishTime", ""))), estrellas, js(texto)))
        nuevo = "const REVIEWS = [\n" + ",\n".join(filas) + "\n];" if filas else "const REVIEWS = [];"
        html, n = re.subn(r"const REVIEWS = \[.*?\];", lambda _: nuevo, html, count=1, flags=re.S)
        if not n:
            sys.exit("No encontré «const REVIEWS» en index.html.")

    cambio = html != original
    if cambio:
        INDEX.write_text(html, encoding="utf-8")
    print(f"Google: {valor} con {total} reseñas. " + ("index.html actualizado." if cambio else "Sin cambios."))
    salida = os.environ.get("GITHUB_OUTPUT")
    if salida:
        with open(salida, "a", encoding="utf-8") as f:
            f.write(f"cambio={'si' if cambio else 'no'}\ntotal={total}\nvalor={valor}\n")


if __name__ == "__main__":
    main()
