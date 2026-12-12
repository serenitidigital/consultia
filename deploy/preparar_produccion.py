#!/usr/bin/env python3
"""Arma la versión de producción del sitio para Hostinger (consultiasalud.com).

No toca los archivos del repositorio: copia el sitio a una carpeta aparte
(por defecto `_produccion/`) y ahí hace los cambios que solo aplican al
dominio final. Así la copia de prueba en GitHub Pages sigue oculta para
Google y las páginas que salen de build_pages.py no se editan a mano.

Qué cambia en la copia:
  1. Quita `noindex,nofollow` de todas las páginas, salvo gracias/ y 404.
  2. Direcciones limpias: /especialidades/psicologia/ -> /especialidades/psicologia
     (canonical, og:url, datos estructurados y sitemap). El servidor sirve
     esa dirección con el archivo .html (ver deploy/htaccess).
  3. 404.html con <base href="/"> para que sus enlaces funcionen desde
     cualquier dirección rota.
  4. robots.txt definitivo, sitemap con fecha de hoy y .htaccess.
  5. Deja fuera lo que no es del sitio público (documentación, originales, etc.).

Uso:  python3 deploy/preparar_produccion.py [carpeta_destino]
"""
import datetime
import pathlib
import re
import shutil
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
DESTINO = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else RAIZ / "_produccion").resolve()
DOMINIO = "https://consultiasalud.com"

# Lo que no se sube al servidor.
EXCLUIR = {".git", ".github", "deploy", "_produccion", "originales",
           "CONTEXTO.md", "README.md", ".nojekyll", "robots.txt", ".DS_Store"}
# Páginas que se quedan fuera de Google aunque el sitio sí se indexe.
SIGUEN_NOINDEX = {"gracias/index.html", "404.html"}
# Scripts de mantenimiento (p. ej. actualizar_resenas.py): no van al servidor.
EXCLUIR.add("scripts")

NOINDEX = re.compile(r'\s*<meta name="robots" content="noindex,\s*nofollow">')
LIMPIA = re.compile(re.escape(DOMINIO) + r"/(especialidades|especialistas)/([a-z0-9-]+)/")


def copiar():
    if DESTINO == RAIZ or DESTINO in RAIZ.parents:
        sys.exit(f"Destino no permitido: {DESTINO}")
    if DESTINO.exists():
        shutil.rmtree(DESTINO)
    def ignorar(carpeta, nombres):
        if pathlib.Path(carpeta) == RAIZ:
            return [x for x in nombres if x in EXCLUIR]
        return [x for x in nombres if x == ".DS_Store"]
    shutil.copytree(RAIZ, DESTINO, ignore=ignorar)


def ajustar_html():
    for html in DESTINO.rglob("*.html"):
        rel = html.relative_to(DESTINO).as_posix()
        txt = html.read_text(encoding="utf-8")
        nuevo = txt if rel in SIGUEN_NOINDEX else NOINDEX.sub("", txt)
        nuevo = LIMPIA.sub(lambda m: f"{DOMINIO}/{m.group(1)}/{m.group(2)}", nuevo)
        if rel == "404.html" and "<base " not in nuevo:
            nuevo = nuevo.replace("<head>", '<head>\n<base href="/">', 1)
        if nuevo != txt:
            html.write_text(nuevo, encoding="utf-8")


def archivos_raiz():
    hoy = datetime.date.today().isoformat()
    sm = (RAIZ / "sitemap.xml").read_text(encoding="utf-8")
    sm = LIMPIA.sub(lambda m: f"{DOMINIO}/{m.group(1)}/{m.group(2)}", sm)
    sm = re.sub(r"<lastmod>[^<]*</lastmod>", f"<lastmod>{hoy}</lastmod>", sm)
    (DESTINO / "sitemap.xml").write_text(sm, encoding="utf-8")
    shutil.copy(RAIZ / "deploy" / "robots.txt", DESTINO / "robots.txt")
    shutil.copy(RAIZ / "deploy" / "htaccess", DESTINO / ".htaccess")


def revisar():
    errores = []
    for html in DESTINO.rglob("*.html"):
        rel = html.relative_to(DESTINO).as_posix()
        txt = html.read_text(encoding="utf-8")
        if rel not in SIGUEN_NOINDEX and "noindex" in txt:
            errores.append(f"{rel}: sigue con noindex")
        if "github.io" in txt:
            errores.append(f"{rel}: apunta a github.io")
    if errores:
        sys.exit("Revisión fallida:\n  " + "\n  ".join(errores))
    n = sum(1 for _ in DESTINO.rglob("*") if _.is_file())
    print(f"Listo: {n} archivos en {DESTINO}")


if __name__ == "__main__":
    copiar()
    ajustar_html()
    archivos_raiz()
    revisar()
