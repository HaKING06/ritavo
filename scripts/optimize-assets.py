"""Optimize Ritavo app screenshots (PNG + WebP) and generate 1200x630 OG images."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"

SCREENSHOTS = ["en-0", "en-1", "en-2", "tr-0", "tr-1", "tr-2"]


def optimize_screenshots():
    results = []
    for name in SCREENSHOTS:
        png_path = SITE / f"{name}.png"
        webp_path = SITE / f"{name}.webp"
        before_size = png_path.stat().st_size
        with Image.open(png_path) as im:
            im.load()
            # Lossless WebP preserves crisp UI text cleanly at much smaller size.
            im.save(webp_path, format="WEBP", lossless=True, method=6)
        after_png = png_path.stat().st_size
        after_webp = webp_path.stat().st_size
        results.append((name, before_size, after_png, after_webp))
    return results


def draw_ripple_icon(draw: ImageDraw.ImageDraw, x: int, y: int, size: int):
    # Matches site/icon.svg geometry: dark rounded square with concentric white ripple arcs.
    r = int(size * 0.255)
    draw.rounded_rectangle([x, y, x + size, y + size], radius=r, fill="#1b1b1b", outline="#454543", width=2)
    cx = x + size / 2
    cy = y + size / 2
    dot_r = size * 0.076
    draw.ellipse([cx - dot_r, cy - dot_r, cx + dot_r, cy + dot_r], fill="#f5f3ee")
    stroke = max(2, int(round(size * 0.039)))
    radii = [size * 0.156, size * 0.248, size * 0.34]
    spans = [(39, 15), (39, 22), (39, 29)]
    for idx, rad in enumerate(radii):
        bbox = [cx - rad, cy - rad, cx + rad, cy + rad]
        for i in range(4):
            a = spans[idx][1] if (i % 2 == 1) else spans[idx][0]
            center_angle = 90 * i
            draw.arc(bbox, start=center_angle - a, end=center_angle + a, fill="#f5f3ee", width=stroke)


def load_font(size: int, bold: bool = False):
    candidates = (
        [
            r"C:\Windows\Fonts\seguisb.ttf",
            r"C:\Windows\Fonts\segoeuib.ttf",
            r"C:\Windows\Fonts\arialbd.ttf",
        ]
        if bold
        else [
            r"C:\Windows\Fonts\segoeui.ttf",
            r"C:\Windows\Fonts\arial.ttf",
        ]
    )
    for c in candidates:
        p = Path(c)
        if p.exists():
            return ImageFont.truetype(str(p), size=size)
    return ImageFont.load_default()


def make_og(lang: str, eyebrow: str, title_line1: str, title_line2: str, subtitle: str, pills: list[str], footer_text: str, shot_name: str, out_name: str):
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), "#f7f6f2")
    draw = ImageDraw.Draw(img)

    # Subtle outer frame & right surface card
    draw.rounded_rectangle([710, 44, 1156, 586], radius=36, fill="#e9e8e2")

    # Concentric subtle rings behind screenshot card
    cx, cy = 933, 315
    for rad in range(120, 320, 26):
        draw.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], outline="#dfddd6", width=1)

    # Paste scaled genuine app screenshot
    with Image.open(SITE / f"{shot_name}.png") as shot:
        shot = shot.convert("RGBA")
        target_h = 490
        target_w = int(round(shot.width * (target_h / shot.height)))
        shot_resized = shot.resize((target_w, target_h), Image.Resampling.LANCZOS)
        # Round corners of screenshot
        mask = Image.new("L", (target_w, target_h), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, target_w, target_h], radius=22, fill=255)
        sx = 933 - target_w // 2
        sy = 315 - target_h // 2
        # Soft drop shadow
        draw.rounded_rectangle([sx + 8, sy + 14, sx + target_w + 8, sy + target_h + 14], radius=22, fill="#d4d2ca")
        img.paste(shot_resized, (sx, sy), mask)

    # Left column brand header
    draw_ripple_icon(draw, 64, 56, 54)
    f_brand = load_font(34, bold=True)
    draw.text((134, 62), "Ritavo", fill="#191918", font=f_brand)

    # Eyebrow badge
    f_eye = load_font(18, bold=True)
    draw.ellipse([64, 152, 74, 162], fill="#809072")
    draw.text((86, 145), eyebrow, fill="#5d5d57", font=f_eye)

    # Headline
    f_h1 = load_font(62, bold=True)
    f_h1_sub = load_font(56, bold=False)
    draw.text((64, 192), title_line1, fill="#191918", font=f_h1)
    draw.text((64, 266), title_line2, fill="#5d5d57", font=f_h1_sub)

    # Subtitle
    f_sub = load_font(24, bold=False)
    draw.multiline_text((64, 358), subtitle, fill="#4c4c47", font=f_sub, spacing=10)

    # Pills
    f_pill = load_font(19, bold=True)
    px = 64
    py = 472
    for text in pills:
        bbox = draw.textbbox((0, 0), text, font=f_pill)
        tw = bbox[2] - bbox[0]
        pw = tw + 34
        draw.rounded_rectangle([px, py, px + pw, py + 44], radius=22, fill="#191918")
        draw.text((px + 17, py + 9), text, fill="#f7f6f2", font=f_pill)
        px += pw + 12

    # Footer URL
    f_url = load_font(20, bold=False)
    draw.text((64, 554), footer_text, fill="#5d5d57", font=f_url)

    out_path = SITE / out_name
    img.save(out_path, format="PNG", optimize=True, compress_level=9)
    return out_path.stat().st_size


if __name__ == "__main__":
    res = optimize_screenshots()
    for name, b, ap, aw in res:
        print(f"{name}: PNG {b} -> {ap} B | WebP {aw} B")

    og_en = make_og(
        "en",
        "RITAVO 1.4.0  /  OPEN SOURCE",
        "Click once.",
        "Repeat at will.",
        "Free, portable auto clicker & mouse\nmacro recorder for Windows.",
        ["473 KB Portable", "1 ms–60 s", "F7 Record · F9 Replay"],
        "ritavo.haking.tr  ·  MIT Open Source  ·  Windows 10/11 x64",
        "en-0",
        "og-en.png",
    )
    og_tr = make_og(
        "tr",
        "RITAVO 1.4.0  /  AÇIK KAYNAK",
        "Bir kez tıkla.",
        "Ritavo tekrarlasın.",
        "Windows için ücretsiz, kurulumsuz\notomatik tıklayıcı ve fare makro kaydedici.",
        ["473 KB Taşınabilir", "1 ms–60 sn", "F7 Kayıt · F9 Oynat"],
        "ritavo.haking.tr  ·  MIT Açık Kaynak  ·  Windows 10/11 x64",
        "tr-0",
        "og-tr.png",
    )
    print(f"og-en.png: {og_en} B | og-tr.png: {og_tr} B")
