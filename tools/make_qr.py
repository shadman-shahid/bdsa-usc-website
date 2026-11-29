import sys, qrcode, qrcode.image.svg, cv2, numpy as np
from PIL import Image, ImageDraw
out, logo_path = sys.argv[1], sys.argv[2]
CARDINAL = (157, 27, 50)
def make(url, name):
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_H, box_size=30, border=4)
    qr.add_data(url); qr.make(fit=True)
    img = qr.make_image(fill_color=CARDINAL, back_color="white").convert("RGBA")
    W = img.size[0]
    # logo in the centre, about 22% of the code width, on a white disc
    L = int(W * 0.22); pad = int(L * 0.10)
    disc = Image.new("RGBA", (L + 2*pad, L + 2*pad), (0, 0, 0, 0))
    ImageDraw.Draw(disc).ellipse((0, 0, disc.size[0]-1, disc.size[1]-1), fill="white")
    logo = Image.open(logo_path).convert("RGBA").resize((L, L), Image.LANCZOS)
    disc.alpha_composite(logo, (pad, pad))
    img.alpha_composite(disc, ((W - disc.size[0])//2, (W - disc.size[1])//2))
    png = f"{out}/{name}.png"; img.convert("RGB").save(png)
    # plain SVG (no logo) for print shops
    qrcode.make(url, image_factory=qrcode.image.svg.SvgPathImage, error_correction=qrcode.constants.ERROR_CORRECT_H, border=4).save(f"{out}/{name}.svg")
    # scan test at full size and at a small print-like size
    for size in (img.size[0], 300):
        a = cv2.cvtColor(np.array(img.convert("RGB").resize((size, size))), cv2.COLOR_RGB2BGR)
        data, _, _ = cv2.QRCodeDetector().detectAndDecode(a)
        print(name, size, "decodes to:", repr(data), "OK" if data == url else "FAIL")
make("https://bdsa-usc.github.io/", "bdsa-usc-alumni-qr")
make("https://shadman-shahid.github.io/bdsa-usc-website/", "bdsa-usc-alumni-qr-current-address")
