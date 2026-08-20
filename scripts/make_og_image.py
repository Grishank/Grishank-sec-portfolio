from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
bg = (8, 9, 11)
cyan = (34, 211, 238)
emerald = (16, 185, 129)
ink = (231, 236, 243)
dim = (113, 121, 138)

img = Image.new("RGB", (W, H), bg)
d = ImageDraw.Draw(img)

# subtle grid
grid_color = (16, 27, 34)
for x in range(0, W, 44):
    d.line([(x, 0), (x, H)], fill=grid_color, width=1)
for y in range(0, H, 44):
    d.line([(0, y), (W, y)], fill=grid_color, width=1)

# glow core circle (approximate with concentric ellipses)
cx, cy = 1000, 150
for r, alpha_layer in [(160, 10), (110, 16), (70, 26), (40, 60)]:
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(34, 211, 238, alpha_layer))
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
d = ImageDraw.Draw(img)

mono = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
mono_reg = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
sans_bold = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
sans_reg = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

f_brand = ImageFont.truetype(mono, 30)
f_status = ImageFont.truetype(mono_reg, 20)
f_name = ImageFont.truetype(sans_bold, 72)
f_tag = ImageFont.truetype(sans_bold, 40)
f_role = ImageFont.truetype(mono_reg, 24)

margin = 90

# status badge
d.ellipse([margin, 70, margin + 10, 80], fill=emerald)
d.text((margin + 22, 60), "SYSTEM ONLINE", font=f_status, fill=emerald)

# brand
d.text((margin, 120), "GRISHANK.SEC", font=f_brand, fill=cyan)

# name
d.text((margin, 220), "Grishank Dubey", font=f_name, fill=ink)

# tagline
d.text((margin, 320), "Defends the perimeter.", font=f_tag, fill=cyan)

# role line
d.text((margin, 390), "SOC ANALYST · BLUE TEAM · CYBERSECURITY ENTHUSIAST", font=f_role, fill=dim)

# bottom divider + meta
d.line([(margin, 500), (W - margin, 500)], fill=(30, 38, 48), width=1)
d.text((margin, 525), "Ghaziabad, India", font=f_role, fill=dim)
d.text((W - margin - 220, 525), "grishank.sec", font=f_role, fill=dim)

img.save("/home/claude/work/portfolio/public/og-image.png")
print("saved")
