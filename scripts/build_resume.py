"""Publish a one-page resume: copies the PDF, draws it as an image and records its links.

    pip install pypdfium2 pypdf pillow
    python scripts/build_resume.py path/to/resume.pdf
"""
import json
import shutil
import sys
from pathlib import Path

import pypdf
import pypdfium2

root = Path(__file__).resolve().parent.parent
source = Path(sys.argv[1])
pages = pypdf.PdfReader(source).pages
if len(pages) != 1:
    sys.exit(f"Expected a one-page resume, found {len(pages)} pages.")
if len(pages[0].extract_text().strip()) < 500:
    sys.exit("This PDF has no readable text. Export it again instead of printing to PDF.")

shutil.copyfile(source, root / "public/Shalin-Bhavsar-Resume.pdf")
pdf = pypdfium2.PdfDocument(source)
image = pdf[0].render(scale=1900 / pdf[0].get_width()).to_pil().convert("RGB")
image.save(root / "public/resume-page.webp", quality=82, method=6)

w, h = float(pages[0].mediabox.width), float(pages[0].mediabox.height)
links = []
for ref in pages[0].get("/Annots") or []:
    note = ref.get_object()
    href = (note.get("/A") or {}).get("/URI")
    if href:
        x0, y0, x1, y1 = map(float, note["/Rect"])
        pct = lambda v, total: round(100 * v / total, 2)
        links.append({"href": href, "left": pct(x0, w), "top": pct(h - y1, h), "width": pct(x1 - x0, w), "height": pct(y1 - y0, h)})
out = {"width": image.width, "height": image.height, "links": links}
(root / "src/data/resume.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
print(out)
