"""Make 4:5 portrait card photos (images/cards/<slug>.jpg) from the originals in images/.

Each entry: slug -> (face_x, face_y, zoom)
  face_x, face_y: where the face is in the original, as fractions of width/height
  zoom: fraction of the original height to keep (1.0 = as tall as possible)
The crop is placed so the face sits about 35% from the top of the card.
"""
from PIL import Image, ImageOps
import glob, os, sys

FOCUS = {
    "ariyan-kabir": (0.47, 0.25, 1.0),
    "sarah-al-hussaini": (0.50, 0.36, 0.90),
    "mohammad-islamul-haque": (0.47, 0.24, 0.60),
    "ragib-ahsan": (0.47, 0.39, 0.60),
    "rezwan-a-rasul": (0.46, 0.22, 0.55),
    "asm-rizvi": (0.46, 0.30, 0.55),
    "farhad-kabir": (0.47, 0.60, 0.50),
    "subrata-das": (0.50, 0.30, 0.85),
    "nayeeb-rafiq": (0.48, 0.28, 0.70),
    "shafat-rahman": (0.47, 0.18, 1.0),
    "sushmit-hossain": (0.40, 0.38, 0.65),
    "tamim-ahmed": (0.57, 0.25, 0.45),
    "tanvir-kaisar": (0.67, 0.50, 0.60),
    "roksana-karim": (0.50, 0.40, 1.0),
    "jasim-uddin": (0.48, 0.35, 1.0),
    "faiz-ali-zaman": (0.47, 0.28, 1.0),
    "priyanka-rani": (0.48, 0.38, 1.0),
    "samiha-tasnim": (0.48, 0.52, 0.42),
    "sarah-uddin": (0.50, 0.42, 1.0),
    "zuhayer-mahtab": (0.47, 0.37, 1.0),
    "baishakhi-rani-biswas": (0.60, 0.45, 0.45),
    "mashnoon-alam-sakib": (0.47, 0.36, 1.0),
    "onyx-s-ahmad": (0.70, 0.55, 0.45),
}
OUT_W, OUT_H = 360, 450

def crop(im, fx, fy, zoom):
    W, H = im.size
    h = H * zoom
    w = h * OUT_W / OUT_H
    if w > W:
        w = W; h = w * OUT_H / OUT_W
    left = min(max(fx * W - w / 2, 0), W - w)
    top = min(max(fy * H - 0.35 * h, 0), H - h)
    return im.crop((round(left), round(top), round(left + w), round(top + h)))

root = os.path.join(os.path.dirname(__file__), "..")
os.makedirs(os.path.join(root, "images/cards"), exist_ok=True)
for path in sorted(glob.glob(os.path.join(root, "images/*.*"))):
    slug = os.path.splitext(os.path.basename(path))[0]
    if slug not in FOCUS:
        print("no crop settings for", slug, file=sys.stderr); continue
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    card = crop(im, *FOCUS[slug]).resize((OUT_W, OUT_H), Image.LANCZOS)
    card.save(os.path.join(root, f"images/cards/{slug}.jpg"), quality=85, optimize=True, progressive=True)
    print("ok", slug)
