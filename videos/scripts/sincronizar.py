"""Copia videos y portadas de videos/out/ al sitio y actualiza duración, título y transcripción.

Uso, desde la raíz del repositorio: python videos/scripts/sincronizar.py <slug> [<slug> ...]
Toma el título y la transcripción de propuesta-sin-slop/guiones.json y la duración del mp4."""
import json, os, shutil, subprocess, sys
from pathlib import Path

raiz = Path(__file__).resolve().parents[2]; slugs = sys.argv[1:]
out = raiz / "videos" / "out"; destino = raiz / "v2" / "fuente" / "video"
guiones = json.loads((raiz / "propuesta-sin-slop" / "guiones.json").read_text(encoding="utf-8"))
ruta = raiz / "v2" / "contenido.json"
datos = json.loads(ruta.read_text(encoding="utf-8"))
for slug in slugs:
    mp4, jpg = out / f"{slug}.mp4", out / f"{slug}.jpg"
    r = subprocess.run(["npx", "remotion", "ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "csv=p=0", str(mp4)], cwd=raiz / "videos", capture_output=True, text=True, shell=os.name == "nt")
    seg = round(float(r.stdout.strip().splitlines()[-1]))
    m, s = divmod(seg, 60)
    shutil.copyfile(mp4, destino / mp4.name); shutil.copyfile(jpg, destino / jpg.name)
    post = next(p for p in datos["posts"] if p["slug"] == slug)
    post["video"]["duracion"] = f"PT{m}M{s}S" if m else f"PT{s}S"
    post["video"]["duracion_texto"] = f"{m} min {s} s" if m and s else (f"{m} min" if m else f"{s} s")
    post["video"]["transcripcion"] = guiones[slug]["transcripcion"]
    post["titulo"] = guiones[slug]["titulo"]
    print(slug, post["video"]["duracion_texto"], f"{mp4.stat().st_size/1e6:.1f} MB")
with open(ruta, "w", encoding="utf-8", newline="\n") as f:
    json.dump(datos, f, ensure_ascii=False, indent=2); f.write("\n")
