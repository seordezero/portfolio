"""Goya 58: build the claude.ai artifact copy of the viewer, where the client works with his own Claude account.

The artifact is private and shared by link from claude.ai, so it carries the plain files (no password page).
The viewer is the same source as the web: only the <base href="../"> goes, because in the artifact the viewer
is the root page. Its client-options module switches itself on there (window.claude) and stays off on the web.

usage: py -3 scripts/goya58_artifact.py ["<plain folder>" ["<out folder>"]]
then publish <out folder> with the claude-artifacts publish_files tool (index.html first).
"""
import shutil
import sys
from pathlib import Path

src = Path(sys.argv[1] if len(sys.argv) > 1 else r"D:/OneDrive/Escritorio/goya58-web")
out = Path(sys.argv[2] if len(sys.argv) > 2 else r"D:/Website/goya58-artifact")

if out.exists():
    shutil.rmtree(out)
out.mkdir(parents=True)

page = (src / "visor" / "index.html").read_text(encoding="utf-8")
assert '<base href="../">' in page, "the viewer's <base> changed: check paths before publishing"
page = page.replace('<base href="../">\n', "").replace('<base href="../">', "")
# claude.ai asks every artifact page for a short description of itself, right after its <title>
page = page.replace("</title>", "</title>\n<meta name=\"claude:search\" content=\"A navigable 3D model of a furnished flat with its furniture budget by room. "
                    "Pieces have options that swap the model and the total; a signed-in client can describe a new option and Claude draws it into the model as simple solids, "
                    "for the architect to approve. Dark interface with floating panels, like an architecture studio's viewer.\">", 1)
# the artifact host serves no .bin or .hdr files: those travel as base64 text (<name>.b64.txt) and getBuf decodes them
tail = "  return (await fetch(name, {cache:'no-cache'})).arrayBuffer();\n}"
assert tail in page, "getBuf changed: update the artifact patch"
page = page.replace(tail, "  if (/\\.(bin|hdr)$/.test(name)) { const t = await (await fetch(name + '.b64.txt')).text();"
                    " return Uint8Array.from(atob(t.trim()), c => c.charCodeAt(0)).buffer; }\n" + tail, 1)
(out / "index.html").write_text(page, encoding="utf-8")

for f in ["data.json", "model.bin", "contexto.json"]:
    shutil.copy2(src / f, out / f)
for d in ["img", "lib", "env", "renders", "arte"]:
    shutil.copytree(src / d, out / d)
import base64
for f in [out / "model.bin", *(out / "env").glob("*.hdr")]:
    f.with_name(f.name + ".b64.txt").write_text(base64.b64encode(f.read_bytes()).decode("ascii"), encoding="ascii")
    f.unlink()
(out / "lib/three/LICENSE").rename(out / "lib/three/LICENSE.txt")   # served types need an extension

files = sorted(p.relative_to(out).as_posix() for p in out.rglob("*") if p.is_file())
print(len(files), "files,", round(sum((out / f).stat().st_size for f in files) / 1e6, 1), "MB ->", out)
