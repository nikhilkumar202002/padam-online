"""Compose Padam's conceptual artwork set. Run: python3 -I compose.py <out_dir>"""
from __future__ import annotations

import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from paint import (
    PALETTE as P,
    brush_stroke,
    canvas_texture,
    grain,
    multiply_texture,
    pigment_wash,
    save,
    value_noise,
    vignette,
)

OUT = sys.argv[1] if len(sys.argv) > 1 else "out"
ONLY = set(sys.argv[2:])


def want(name):
    return not ONLY or name in ONLY


def solid_ground(w, h, color, seed=1, strength=0.6):
    return canvas_texture(w, h, color, seed=seed, strength=strength)


# ---------------------------------------------------------------- artworks
def gestural_painting(w, h, ground, seed, palette_keys, n=7, dark=False):
    img = solid_ground(w, h, ground, seed, 0.7 if not dark else 0.5)
    random.seed(seed)
    for i in range(3):
        img = pigment_wash(
            img,
            (random.uniform(0.1, 0.9) * w, random.uniform(0.2, 0.8) * h),
            random.uniform(0.25, 0.5) * w,
            P[random.choice(palette_keys)],
            seed=seed + i,
            alpha=0.35 if not dark else 0.28,
        )
    for i in range(n):
        random.seed(seed * 31 + i)
        y = random.uniform(0.15, 0.85) * h
        x0 = random.uniform(-0.1, 0.25) * w
        x1 = random.uniform(0.65, 1.1) * w
        pts = [
            (x0, y + random.uniform(-0.2, 0.2) * h),
            (random.uniform(0.25, 0.45) * w, y + random.uniform(-0.35, 0.35) * h),
            (random.uniform(0.55, 0.75) * w, y + random.uniform(-0.35, 0.35) * h),
            (x1, y + random.uniform(-0.2, 0.2) * h),
        ]
        cols = [P[k] for k in random.sample(palette_keys, min(2, len(palette_keys)))]
        brush_stroke(img, pts, random.uniform(0.05, 0.16) * h, cols, bristles=80,
                     dryness=random.uniform(0.3, 0.8), seed=seed + i * 7)
    return grain(img, 4, seed)


def mural_panel(w, h, seed=11, ground=P["lime_white"]):
    """Abstract homage to the logic of Kerala mural painting: a restricted
    five-pigment palette, dense outlined organic forms, ornamental bands.
    Deliberately non-figurative to avoid pastiche of sacred iconography."""
    img = solid_ground(w, h, ground, seed, 0.9)
    img = pigment_wash(img, (w * 0.3, h * 0.4), w * 0.5, P["ochre"], seed, 0.45)
    img = pigment_wash(img, (w * 0.8, h * 0.7), w * 0.4, P["mural_green"], seed + 1, 0.35)
    d = ImageDraw.Draw(img, "RGBA")
    random.seed(seed)
    # ornamental bands top and bottom
    for yb in (int(h * 0.06), int(h * 0.94)):
        d.rectangle([0, yb - h * 0.025, w, yb + h * 0.025], fill=P["deep_red"] + (230,))
        for x in range(0, w, int(h * 0.05)):
            d.ellipse([x, yb - h * 0.012, x + h * 0.024, yb + h * 0.012], outline=P["lime_white"] + (220,), width=max(2, w // 900))
    # leaf / petal field
    for i in range(70):
        cx, cy = random.uniform(0, w), random.uniform(h * 0.12, h * 0.88)
        L = random.uniform(0.05, 0.16) * h
        ang = random.uniform(0, math.pi)
        col = random.choice([P["mural_green"], P["terracotta"], P["ochre"], P["deep_red"], P["olive"]])
        pts = []
        for t in np.linspace(0, 2 * math.pi, 40):
            r = L * (0.5 + 0.5 * math.cos(t)) ** 0.8
            x = cx + math.cos(ang) * (r * math.cos(t)) - math.sin(ang) * (L * 0.32 * math.sin(t))
            y = cy + math.sin(ang) * (r * math.cos(t)) + math.cos(ang) * (L * 0.32 * math.sin(t))
            pts.append((x, y))
        d.polygon(pts, fill=col + (205,), outline=P["lamp_black"] + (235,))
        d.line([pts[0], pts[20]], fill=P["lamp_black"] + (160,), width=max(1, w // 1400))
    # concentric arcs (aureoles)
    for i in range(5):
        cx, cy = random.uniform(0.1, 0.9) * w, random.uniform(0.3, 0.7) * h
        for k in range(5):
            r = h * (0.08 + k * 0.03)
            d.arc([cx - r, cy - r, cx + r, cy + r], 180, 360, fill=random.choice([P["lamp_black"], P["deep_red"], P["gold"]]) + (220,), width=max(2, w // 700))
    img = img.filter(ImageFilter.GaussianBlur(0.7))
    # craquelure
    cr = value_noise(w, h, 18, 3, seed + 5)
    edges = np.abs(cr - 0.5) < 0.012
    a = np.asarray(img, np.float32)
    a[edges] *= 0.78
    img = Image.fromarray(a.astype(np.uint8))
    img = multiply_texture(img, canvas_texture(w, h, (235, 228, 214), seed + 2, 1.6), 0.45)
    return grain(img, 5, seed)


def pigments_macro(w, h, seed=21):
    img = canvas_texture(w, h, (206, 198, 184), seed, 1.8)  # stone-like slab
    img = pigment_wash(img, (w * 0.5, h * 0.5), w * 0.8, (180, 170, 152), seed, 0.4)
    random.seed(seed)
    mounds = [
        (0.22, 0.38, 0.17, P["terracotta"]),
        (0.52, 0.30, 0.14, P["ochre"]),
        (0.78, 0.45, 0.16, P["mural_green"]),
        (0.38, 0.72, 0.13, P["lamp_black"]),
        (0.66, 0.76, 0.12, P["deep_red"]),
        (0.12, 0.80, 0.08, P["lime_white"]),
    ]
    arr = np.asarray(img, np.float32)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    for i, (cx, cy, r, col) in enumerate(mounds):
        cx, cy, r = cx * w, cy * h, r * w
        nz = value_noise(w, h, r * 0.3, 3, seed + i)
        dist = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / r + (nz - 0.5) * 0.35
        mask = np.clip(1.15 - dist, 0, 1) ** 0.6
        shade = 0.75 + 0.35 * np.clip(1 - np.sqrt(((xx - cx + r * 0.25) ** 2 + (yy - cy + r * 0.25) ** 2)) / r, 0, 1)
        speck = np.random.default_rng(seed + i).normal(0, 14, (h, w))
        c = np.array(col, np.float32)[None, None] * shade[..., None] + speck[..., None]
        # shadow
        sd = np.sqrt((xx - cx - r * 0.12) ** 2 + (yy - cy - r * 0.15) ** 2) / (r * 1.1)
        sm = np.clip(1 - sd, 0, 1) ** 1.5 * 0.35
        arr = arr * (1 - sm[..., None])
        arr = arr * (1 - mask[..., None]) + c * mask[..., None]
        # scattered dust
        dust = (np.random.default_rng(seed + 50 + i).random((h, w)) < 0.004) & (dist < 1.9) & (dist > 1.0)
        arr[dust] = arr[dust] * 0.3 + np.array(col) * 0.7
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    return vignette(grain(img, 4, seed), 0.45)


def color_field(w, h, seed=31):
    img = solid_ground(w, h, P["warm_white"], seed, 0.8)
    d = ImageDraw.Draw(img, "RGBA")
    blocks = [
        (0.08, 0.1, 0.55, 0.62, P["terracotta"]),
        (0.42, 0.34, 0.92, 0.9, P["olive"]),
        (0.2, 0.68, 0.48, 0.92, P["ochre"]),
    ]
    for i, (x0, y0, x1, y1, c) in enumerate(blocks):
        layer = Image.new("L", (w, h), 0)
        ld = ImageDraw.Draw(layer)
        ld.rectangle([x0 * w, y0 * h, x1 * w, y1 * h], fill=255)
        nz = value_noise(w, h, 12, 3, seed + i)
        m = np.asarray(layer.filter(ImageFilter.GaussianBlur(w * 0.004)), np.float32) / 255
        m = np.clip(m * (0.75 + nz * 0.4), 0, 1) * 0.88
        arr = np.asarray(img, np.float32)
        arr = arr * (1 - m[..., None]) + np.array(c)[None, None] * m[..., None]
        img = Image.fromarray(arr.astype(np.uint8))
    brush_stroke(img, [(w * 0.05, h * 0.5), (w * 0.4, h * 0.3), (w * 0.65, h * 0.75), (w * 0.98, h * 0.45)],
                 h * 0.035, [P["charcoal"], P["lamp_black"]], bristles=40, dryness=0.6, seed=seed)
    return grain(img, 4, seed)


# ---------------------------------------------------------------- spaces
def room(w, h, art: Image.Image, seed=41, wall=(228, 221, 207), floor=(150, 118, 88), light=1.0,
         back=(0.24, 0.16, 0.76, 0.7), art_box=(0.08, 0.12, 0.92, 0.82), bench=True):
    """One-point perspective gallery/space with artwork covering the back wall."""
    img = Image.new("RGB", (w, h))
    bx0, by0, bx1, by1 = back[0] * w, back[1] * h, back[2] * w, back[3] * h
    d = ImageDraw.Draw(img)
    # ceiling
    d.polygon([(0, 0), (w, 0), (bx1, by0), (bx0, by0)], fill=tuple(int(c * 0.92) for c in wall))
    # floor
    d.polygon([(0, h), (w, h), (bx1, by1), (bx0, by1)], fill=floor)
    # side walls
    d.polygon([(0, 0), (bx0, by0), (bx0, by1), (0, h)], fill=tuple(int(c * 0.82) for c in wall))
    d.polygon([(w, 0), (bx1, by0), (bx1, by1), (w, h)], fill=tuple(int(c * 0.88) for c in wall))
    # back wall
    d.rectangle([bx0, by0, bx1, by1], fill=wall)
    # artwork on back wall
    aw, ah = int((bx1 - bx0) * (art_box[2] - art_box[0])), int((by1 - by0) * (art_box[3] - art_box[1]))
    ax, ay = int(bx0 + (bx1 - bx0) * art_box[0]), int(by0 + (by1 - by0) * art_box[1])
    a = art.resize((aw, ah), Image.LANCZOS)
    img.paste(a, (ax, ay))
    arr = np.asarray(img, np.float32)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    # floor planks / texture perspective lines
    fl = Image.fromarray(arr.astype(np.uint8))
    fd = ImageDraw.Draw(fl, "RGBA")
    for i in range(-14, 15):
        x_far = (bx0 + bx1) / 2 + i * (bx1 - bx0) / 28
        x_near = w / 2 + i * w / 14
        fd.line([(x_far, by1), (x_near, h)], fill=(0, 0, 0, 22), width=2)
    arr = np.asarray(fl, np.float32)
    # lighting: soft skylight falloff + ambient occlusion in corners
    lightmap = 0.78 + 0.32 * np.exp(-(((xx - w * 0.5) / (w * 0.6)) ** 2 + ((yy - h * 0.25) / (h * 0.7)) ** 2))
    arr *= (lightmap * light)[..., None]
    # floor reflection of artwork
    refl = a.transpose(Image.FLIP_TOP_BOTTOM).resize((aw, int(ah * 0.35))).filter(ImageFilter.GaussianBlur(12))
    ra = np.asarray(refl, np.float32)
    y0r = int(by1)
    hh = min(ra.shape[0], h - y0r)
    fade = np.linspace(0.18, 0, hh)[:, None, None]
    arr[y0r:y0r + hh, ax:ax + aw] = arr[y0r:y0r + hh, ax:ax + aw] * (1 - fade) + ra[:hh] * fade
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    if bench:
        d = ImageDraw.Draw(img, "RGBA")
        cx = w * 0.5
        bw, by = w * 0.22, h * 0.84
        d.rectangle([cx - bw / 2, by - h * 0.035, cx + bw / 2, by], fill=(30, 26, 22, 235))
        d.rectangle([cx - bw / 2 + 10, by, cx - bw / 2 + 24, by + h * 0.06], fill=(30, 26, 22, 235))
        d.rectangle([cx + bw / 2 - 24, by, cx + bw / 2 - 10, by + h * 0.06], fill=(30, 26, 22, 235))
        sh = Image.new("L", (w, h), 0)
        ImageDraw.Draw(sh).ellipse([cx - bw * 0.6, by + h * 0.045, cx + bw * 0.6, by + h * 0.085], fill=120)
        sh = sh.filter(ImageFilter.GaussianBlur(18))
        img = Image.composite(Image.new("RGB", (w, h), (20, 16, 12)), img, sh.point(lambda v: v // 2))
    img = img.filter(ImageFilter.GaussianBlur(0.5))
    return vignette(grain(img, 4, seed), 0.3)


def facade(w, h, art, seed=51):
    """Exterior wall carrying a large mural, seen frontally at dusk-warm light."""
    sky = Image.new("RGB", (w, h), (226, 214, 190))
    sky = pigment_wash(sky, (w * 0.7, h * 0.1), w * 0.6, (236, 196, 150), seed, 0.5)
    d = ImageDraw.Draw(sky)
    wx0, wy0, wx1, wy1 = w * 0.06, h * 0.12, w * 0.94, h * 0.86
    mural = art.resize((int(wx1 - wx0), int(wy1 - wy0)), Image.LANCZOS)
    wall = canvas_texture(mural.width, mural.height, (200, 190, 172), seed, 2.2)
    mural = Image.blend(mural, multiply_texture(mural, wall, 1.0), 0.5)
    sky.paste(mural, (int(wx0), int(wy0)))
    # parapet, plinth and windows
    d.rectangle([wx0 - 10, wy0 - h * 0.03, wx1 + 10, wy0], fill=(176, 166, 148))
    d.rectangle([0, wy1, w, h], fill=(120, 108, 92))
    for i in range(3):
        x = wx0 + (wx1 - wx0) * (0.18 + i * 0.32)
        d.rectangle([x, wy1 - h * 0.2, x + w * 0.06, wy1], fill=(40, 36, 32))
    # human figure for scale (simple silhouette)
    fx, fy = w * 0.72, wy1
    d.ellipse([fx - 9, fy - h * 0.15, fx + 9, fy - h * 0.15 + 18], fill=(25, 22, 18))
    d.rectangle([fx - 10, fy - h * 0.13, fx + 10, fy - h * 0.04], fill=(25, 22, 18))
    d.rectangle([fx - 8, fy - h * 0.04, fx - 2, fy], fill=(25, 22, 18))
    d.rectangle([fx + 2, fy - h * 0.04, fx + 8, fy], fill=(25, 22, 18))
    sky = sky.filter(ImageFilter.GaussianBlur(0.5))
    return vignette(grain(sky, 4, seed), 0.35)


def sculpture(w, h, seed=61):
    """Stacked organic forms on a plinth in a quiet gallery."""
    img = canvas_texture(w, h, (214, 206, 192), seed, 0.6)
    img = pigment_wash(img, (w * 0.5, h * 0.3), w * 0.5, (236, 230, 218), seed, 0.6)
    arr = np.asarray(img, np.float32)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    # floor
    arr[int(h * 0.78):] *= 0.82
    # plinth
    px0, px1, py0 = w * 0.38, w * 0.62, h * 0.6
    arr[int(py0):int(h * 0.82), int(px0):int(px1)] = np.array([236, 232, 224]) * (0.9 + 0.1 * (xx[int(py0):int(h * 0.82), int(px0):int(px1)] - px0) / (px1 - px0))[..., None]
    forms = [
        (0.5, 0.53, 0.13, 0.07, P["terracotta"]),
        (0.51, 0.42, 0.09, 0.06, P["ochre"]),
        (0.49, 0.335, 0.11, 0.05, P["olive"]),
        (0.505, 0.25, 0.05, 0.045, P["charcoal"]),
    ]
    for i, (cx, cy, rx, ry, col) in enumerate(forms):
        cx, cy, rx, ry = cx * w, cy * h, rx * w, ry * h
        nz = value_noise(w, h, 60, 2, seed + i)
        e = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2 + (nz - 0.5) * 0.5
        m = np.clip((1 - e) * 6, 0, 1)
        # light from upper-left
        lx = np.clip(1 - (((xx - cx + rx * 0.4) / rx) ** 2 + ((yy - cy + ry * 0.5) / ry) ** 2) * 0.6, 0, 1)
        shade = 0.55 + 0.6 * lx
        c = np.array(col, np.float32)[None, None] * shade[..., None]
        arr = arr * (1 - m[..., None]) + c * m[..., None]
    # cast shadow on floor
    sd = ((xx - w * 0.6) / (w * 0.22)) ** 2 + ((yy - h * 0.83) / (h * 0.025)) ** 2
    arr *= (1 - np.clip(1 - sd, 0, 1) * 0.35)[..., None]
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))
    return vignette(grain(img, 4, seed), 0.35)


def exhibition_wall(w, h, works, seed=71):
    img = canvas_texture(w, h, (236, 231, 221), seed, 0.5)
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle([0, h * 0.86, w, h], fill=(120, 96, 72))
    random.seed(seed)
    slots = [(0.08, 0.18, 0.3, 0.6), (0.36, 0.12, 0.6, 0.44), (0.36, 0.5, 0.48, 0.7), (0.52, 0.5, 0.6, 0.7), (0.66, 0.2, 0.92, 0.66)]
    for i, (x0, y0, x1, y1) in enumerate(slots):
        art = works[i % len(works)]
        bw, bh = int((x1 - x0) * w), int((y1 - y0) * h)
        sh = Image.new("L", (w, h), 0)
        ImageDraw.Draw(sh).rectangle([x0 * w + 10, y0 * h + 14, x1 * w + 10, y1 * h + 14], fill=110)
        sh = sh.filter(ImageFilter.GaussianBlur(14))
        img = Image.composite(Image.new("RGB", (w, h), (60, 50, 40)), img, sh.point(lambda v: v // 2))
        frame = Image.new("RGB", (bw, bh), (24, 22, 18))
        mat = 8 + int(bw * 0.04)
        frame.paste(Image.new("RGB", (bw - 16, bh - 16), (246, 243, 236)), (8, 8))
        frame.paste(art.resize((bw - mat * 2, bh - mat * 2)), (mat, mat))
        img.paste(frame, (int(x0 * w), int(y0 * h)))
    # bench-height publication on plinth
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle([w * 0.74, h * 0.72, w * 0.9, h * 0.9], fill=(240, 237, 230, 255))
    d.polygon([(w * 0.76, h * 0.72), (w * 0.88, h * 0.72), (w * 0.86, h * 0.69), (w * 0.78, h * 0.69)], fill=P["terracotta"] + (255,))
    return vignette(grain(img.filter(ImageFilter.GaussianBlur(0.5)), 4, seed), 0.3)


# ---------------------------------------------------------------- process
def palette_daubs(w, h, seed=81):
    img = canvas_texture(w, h, (184, 150, 110), seed, 1.4)  # wooden palette ground
    nz = value_noise(w, h, 40, 3, seed)
    arr = np.asarray(img, np.float32)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    arr *= (0.85 + 0.3 * (np.sin(yy / h * 60 + nz * 8) * 0.5 + 0.5) * 0.4)[..., None]
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    random.seed(seed)
    for i, k in enumerate(["terracotta", "ochre", "mural_green", "lamp_black", "deep_red", "lime_white", "olive"]):
        cx, cy = random.uniform(0.15, 0.85) * w, random.uniform(0.15, 0.85) * h
        for j in range(3):
            a = random.uniform(0, 6.28)
            L = random.uniform(0.06, 0.16) * w
            brush_stroke(img, [(cx, cy), (cx + math.cos(a) * L * 0.5, cy + math.sin(a) * L * 0.6), (cx + math.cos(a) * L, cy + math.sin(a) * L)],
                         random.uniform(0.03, 0.06) * w, [P[k]], bristles=40, dryness=0.2, seed=seed + i * 10 + j, steps=120)
    return vignette(grain(img, 5, seed), 0.4)


def scaffold_over_mural(w, h, art, seed=91):
    img = art.resize((w, h))
    d = ImageDraw.Draw(img, "RGBA")
    for x in np.linspace(w * 0.1, w * 0.9, 4):
        d.rectangle([x - 5, 0, x + 5, h], fill=(70, 70, 66, 235))
    for y in np.linspace(h * 0.2, h * 0.9, 3):
        d.rectangle([0, y - 6, w, y + 6], fill=(70, 70, 66, 235))
        d.rectangle([w * 0.1, y + 6, w * 0.9, y + 22], fill=(150, 120, 86, 245))
    for x in np.linspace(w * 0.1, w * 0.7, 3):
        d.line([(x, h * 0.2), (x + w * 0.27, h * 0.9)], fill=(70, 70, 66, 200), width=6)
    return vignette(grain(img, 5, seed), 0.35)


def wet_detail(w, h, seed=101):
    img = canvas_texture(w, h, P["lime_white"], seed, 1.2)
    random.seed(seed)
    for i in range(5):
        y = h * (0.15 + i * 0.17)
        brush_stroke(img, [(-50, y), (w * 0.35, y - h * 0.08), (w * 0.7, y + h * 0.1), (w + 50, y)], h * 0.14,
                     [P[random.choice(["terracotta", "ochre", "mural_green", "deep_red", "olive"])] for _ in range(2)],
                     bristles=110, dryness=0.35, seed=seed + i)
    return grain(img, 4, seed)


def bowls(w, h, seed=111):
    img = canvas_texture(w, h, (60, 54, 46), seed, 1.6)
    arr = np.asarray(img, np.float32)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    for i, (cx, cy, r, col) in enumerate([(0.3, 0.4, 0.16, "terracotta"), (0.62, 0.35, 0.14, "ochre"), (0.48, 0.72, 0.15, "mural_green"), (0.82, 0.7, 0.1, "lime_white")]):
        cx, cy, r = cx * w, cy * h, r * w
        dist = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / r
        rim = np.clip(1 - np.abs(dist - 1) * 12, 0, 1)
        inner = np.clip((0.9 - dist) * 8, 0, 1)
        sh = np.clip(1 - np.sqrt((xx - cx - r * 0.15) ** 2 + (yy - cy - r * 0.2) ** 2) / (r * 1.25), 0, 1) * 0.5
        arr *= (1 - sh)[..., None]
        arr = arr * (1 - rim[..., None]) + np.array([214, 206, 192])[None, None] * rim[..., None]
        sp = np.random.default_rng(seed + i).normal(0, 12, (h, w))
        c = np.array(P[col], np.float32)[None, None] * (0.8 + 0.3 * np.clip(1 - dist, 0, 1))[..., None] + sp[..., None]
        arr = arr * (1 - inner[..., None]) + c * inner[..., None]
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    return vignette(img, 0.5)


def brushes_jar(w, h, seed=121):
    img = canvas_texture(w, h, (226, 218, 202), seed, 0.8)
    img = pigment_wash(img, (w * 0.5, h * 0.4), w * 0.5, P["ochre"], seed, 0.25)
    d = ImageDraw.Draw(img, "RGBA")
    random.seed(seed)
    jx, jy = w * 0.5, h * 0.62
    for i in range(14):
        a = random.uniform(-0.45, 0.45)
        L = random.uniform(0.35, 0.55) * h
        x2, y2 = jx + math.sin(a) * L, jy - math.cos(a) * L
        d.line([(jx + random.uniform(-30, 30), jy), (x2, y2)], fill=random.choice([(40, 32, 26), (150, 110, 70), (120, 40, 30)]) + (255,), width=random.randint(6, 12))
        d.ellipse([x2 - 8, y2 - 18, x2 + 8, y2 + 6], fill=random.choice([P["terracotta"], P["lamp_black"], P["ochre"], P["mural_green"]]) + (255,))
    d.rounded_rectangle([jx - w * 0.09, jy - h * 0.02, jx + w * 0.09, h * 0.9], radius=20, fill=(190, 196, 188, 200), outline=(140, 146, 138, 255), width=3)
    return vignette(grain(img.filter(ImageFilter.GaussianBlur(0.8)), 5, seed), 0.4)


# ---------------------------------------------------------------- ventures
def digital_grid(w, h, seed=131):
    img = Image.new("RGB", (w, h), (19, 20, 18))
    d = ImageDraw.Draw(img, "RGBA")
    step = w // 24
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=(250, 248, 243, 16))
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=(250, 248, 243, 16))
    random.seed(seed)
    # interface fragments
    for i in range(7):
        x0 = random.randrange(0, w - step * 6, step)
        y0 = random.randrange(0, h - step * 4, step)
        bw, bh = step * random.randint(3, 8), step * random.randint(2, 5)
        d.rectangle([x0, y0, x0 + bw, y0 + bh], outline=(250, 248, 243, 70), width=2)
        for k in range(random.randint(2, 5)):
            yy = y0 + step * 0.5 + k * step * 0.4
            d.line([(x0 + step * 0.4, yy), (x0 + step * 0.4 + random.uniform(0.3, 0.9) * (bw - step), yy)], fill=(250, 248, 243, 90), width=3)
    # one luminous painted arc: the brand stroke translated to the screen
    pts = [(w * 0.05, h * 0.8), (w * 0.35, h * 0.1), (w * 0.65, h * 0.95), (w * 0.95, h * 0.25)]
    from paint import bezier

    path = bezier(pts, 300)
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.line([tuple(p) for p in path], fill=P["ochre"] + (255,), width=int(h * 0.012))
    blur = glow.filter(ImageFilter.GaussianBlur(h * 0.02))
    img.paste(blur, (0, 0), blur)
    img.paste(glow, (0, 0), glow)
    return grain(img, 3, seed)


def wood(w, h, seed=141):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nz = np.asarray(Image.fromarray((value_noise(w // 10, h, 40, 4, seed) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
    rings = np.sin((yy / h * 26 + nz * 3.2 + np.sin(xx / w * 2.2) * 0.8) * math.pi)
    fine = np.asarray(Image.fromarray((value_noise(w // 12, h, 1.5, 1, seed + 2) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
    t = rings * 0.5 + 0.5
    light = np.array([196, 150, 102], np.float32)
    dark = np.array([122, 80, 48], np.float32)
    arr = light[None, None] * (1 - t[..., None] * 0.55) + dark[None, None] * (t[..., None] * 0.55)
    arr *= (0.92 + fine * 0.16)[..., None]
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    # carved channel (sculptural detail)
    d = ImageDraw.Draw(img, "RGBA")
    from paint import bezier

    path = bezier([(w * -0.05, h * 0.7), (w * 0.3, h * 0.3), (w * 0.6, h * 0.9), (w * 1.05, h * 0.4)], 300)
    d.line([tuple(p + [0, 6]) for p in path], fill=(250, 230, 200, 90), width=int(h * 0.03))
    d.line([tuple(p) for p in path], fill=(70, 40, 22, 200), width=int(h * 0.026))
    return vignette(grain(img.filter(ImageFilter.GaussianBlur(0.6)), 3, seed), 0.45)


# ---------------------------------------------------------------- panorama
def panorama(w, h, seed=151):
    left = mural_panel(w, h, seed)
    right = gestural_painting(w, h, P["warm_white"], seed + 1, ["terracotta", "ochre", "olive", "charcoal"], n=6)
    xx = np.linspace(0, 1, w)[None, :, None]
    nz = value_noise(w, h, 120, 3, seed)[..., None]
    m = np.clip((xx - 0.35 + (nz - 0.5) * 0.4) * 3.2, 0, 1)
    arr = np.asarray(left, np.float32) * (1 - m) + np.asarray(right, np.float32) * m
    img = Image.fromarray(arr.astype(np.uint8))
    brush_stroke(img, [(-20, h * 0.62), (w * 0.3, h * 0.35), (w * 0.62, h * 0.78), (w + 20, h * 0.4)], h * 0.05,
                 [P["charcoal"], P["lamp_black"]], bristles=50, dryness=0.3, seed=seed + 9, steps=700)
    return grain(img, 4, seed)


def dark_pigment(w, h, seed=161):
    img = canvas_texture(w, h, (28, 27, 22), seed, 1.1)
    img = pigment_wash(img, (w * 0.25, h * 0.3), w * 0.45, P["terracotta"], seed, 0.22)
    img = pigment_wash(img, (w * 0.8, h * 0.75), w * 0.4, P["olive"], seed + 1, 0.22)
    img = pigment_wash(img, (w * 0.6, h * 0.2), w * 0.3, P["ochre"], seed + 2, 0.12)
    return grain(img, 5, seed)


def main():
    o = lambda *p: os.path.join(OUT, *p)
    W, H = 2400, 1400

    hero = None
    if want("hero") or want("menu") or want("og"):
        hero = gestural_painting(W, H, (24, 23, 19), 7, ["terracotta", "ochre", "olive", "deep_red", "lime_white"], n=9, dark=True)
        save(hero, o("hero", "hero-artwork.webp"), 78)
        save(hero.resize((1200, 700)), o("hero", "hero-artwork-sm.webp"), 74)
    if want("roots"):
        save(mural_panel(1600, 2000, 11), o("roots", "mural-study.webp"))
        save(pigments_macro(1600, 1200, 21), o("roots", "pigments.webp"))
        save(wet_detail(1400, 1800, 101), o("roots", "brushwork.webp"))
        save(color_field(1600, 1200, 31), o("roots", "contemporary.webp"))
    art_intro = gestural_painting(1600, 1000, P["warm_white"], 17, ["terracotta", "ochre", "olive", "charcoal"], n=7)
    if want("intro"):
        save(art_intro, o("intro", "canvas.webp"))
        save(room(W, H, art_intro, 41, back=(0.3, 0.2, 0.7, 0.68), art_box=(0.0, 0.0, 1.0, 1.0)), o("intro", "space.webp"), 80)
    if want("projects") or want("community") or want("services"):
        mural_a = mural_panel(2000, 1100, 211)
        gest_b = gestural_painting(2000, 700, P["canvas"], 27, ["terracotta", "ochre", "mural_green", "charcoal"], n=6)
        gest_c = gestural_painting(1400, 900, P["warm_white"], 37, ["olive", "terracotta", "ochre"], n=5)
        if want("projects") or want("services"):
            save(facade(W, H, mural_a, 51), o("portfolio", "public-art.webp"))
            save(room(W, H, gest_b, 43, wall=(222, 214, 198), floor=(110, 106, 98), back=(0.12, 0.24, 0.88, 0.66), art_box=(0.02, 0.18, 0.98, 0.78), bench=False), o("portfolio", "institutional.webp"))
            save(room(W, H, gest_c, 45, wall=(236, 226, 206), floor=(156, 112, 76), back=(0.26, 0.14, 0.74, 0.72), art_box=(0.12, 0.14, 0.88, 0.7)), o("portfolio", "interiors.webp"))
            save(sculpture(W, H, 61), o("portfolio", "sculpture.webp"))
            save(exhibition_wall(W, H, [gest_c, color_field(800, 600, 33), mural_panel(600, 800, 13), wet_detail(600, 600, 103)], 71), o("portfolio", "exhibitions.webp"))
            save(wet_detail(1600, 1100, 107), o("services", "murals.webp"))
            save(color_field(1600, 1100, 35), o("services", "custom.webp"))
        if want("community"):
            save(palette_daubs(1200, 1500, 81), o("community", "palette.webp"))
            save(scaffold_over_mural(1600, 1100, mural_a, 91), o("community", "mural-execution.webp"))
            save(bowls(1200, 1200, 111), o("community", "materials.webp"))
            save(brushes_jar(1100, 1400, 121), o("community", "studio.webp"))
            save(wet_detail(1400, 1000, 109), o("community", "process.webp"))
    if want("ventures"):
        save(digital_grid(1800, 1200, 131), o("ventures", "domain-dude.webp"))
        save(wood(1800, 1200, 141), o("ventures", "timber-crafts.webp"))
    if want("beyond"):
        save(panorama(3000, 1300, 151), o("beyond", "panorama.webp"), 78)
    if want("textures"):
        save(dark_pigment(1920, 1200, 161), o("textures", "dark-pigment.webp"), 72)
        save(canvas_texture(800, 800, P["canvas"], 5, 1.0), o("textures", "canvas.webp"), 70)
    if hero is not None and want("og"):
        og = hero.resize((1200, 700)).crop((0, 35, 1200, 665))
        os.makedirs(o("brand"), exist_ok=True)
        og.save(o("brand", "og-base.png"))


if __name__ == "__main__":
    main()
