"""Procedural painterly toolkit used to generate Padam's conceptual artwork.

Everything here is original, generated from code. Nothing is derived from
reference sites or third-party imagery.
"""
from __future__ import annotations

import math
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops

PALETTE = {
    "canvas": (243, 239, 230),
    "warm_white": (250, 248, 243),
    "charcoal": (23, 23, 19),
    "terracotta": (163, 79, 53),
    "ochre": (196, 160, 100),
    "olive": (98, 99, 75),
    "mural_green": (58, 84, 58),
    "deep_red": (122, 40, 28),
    "sienna": (140, 86, 52),
    "lamp_black": (35, 32, 28),
    "lime_white": (233, 226, 208),
    "indigo": (44, 54, 70),
    "gold": (176, 136, 64),
}


def rng(seed: int):
    random.seed(seed)
    np.random.seed(seed)


def value_noise(w: int, h: int, scale: float, octaves: int = 4, seed: int = 0) -> np.ndarray:
    """Fractal value noise in [0,1]."""
    r = np.random.default_rng(seed)
    out = np.zeros((h, w), np.float32)
    amp, total = 1.0, 0.0
    for o in range(octaves):
        s = scale / (2 ** o)
        gw, gh = max(2, int(w / s) + 2), max(2, int(h / s) + 2)
        grid = r.random((gh, gw)).astype(np.float32)
        img = Image.fromarray((grid * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        out += np.asarray(img, np.float32) / 255 * amp
        total += amp
        amp *= 0.5
    return out / total


def canvas_texture(w: int, h: int, base=PALETTE["canvas"], seed: int = 1, strength: float = 1.0) -> Image.Image:
    """Linen / raw canvas ground with weave and mottling."""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    weave = (np.sin(xx * 1.9) * 0.5 + np.sin(yy * 2.1) * 0.5) * 3.0
    r = np.random.default_rng(seed)
    grain = r.normal(0, 5.0, (h, w)).astype(np.float32)
    mottle = (value_noise(w, h, 380, 4, seed) - 0.5) * 18
    fibres = (value_noise(w, h, 6, 1, seed + 3) - 0.5) * 8
    d = (weave + grain + mottle + fibres) * strength
    arr = np.zeros((h, w, 3), np.float32)
    for i in range(3):
        arr[..., i] = base[i] + d * (1.0 if i < 2 else 0.9)
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))


def bezier(points, n=400):
    pts = np.array(points, np.float32)
    out = []
    for t in np.linspace(0, 1, n):
        p = pts.copy()
        while len(p) > 1:
            p = p[:-1] * (1 - t) + p[1:] * t
        out.append(p[0])
    return np.array(out)


def _jitter(c, amount):
    return tuple(int(max(0, min(255, v + random.uniform(-amount, amount)))) for v in c)


def brush_stroke(
    img: Image.Image,
    points,
    width: float,
    colors,
    bristles: int = 70,
    dryness: float = 0.5,
    opacity: float = 0.92,
    taper: float = 0.25,
    seed: int = 0,
    steps: int = 420,
):
    """Paint a bristle-brush stroke along a bezier path onto img (RGB) in place."""
    rng(seed)
    w, h = img.size
    path = bezier(points, steps)
    d = np.gradient(path, axis=0)
    norm = np.stack([-d[:, 1], d[:, 0]], 1)
    norm /= np.linalg.norm(norm, axis=1, keepdims=True) + 1e-6
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    n = len(path)
    for b in range(bristles):
        off = (b / max(1, bristles - 1) - 0.5) * width
        col = colors[min(len(colors) - 1, int(random.random() ** 1.2 * len(colors)))] if random.random() < 0.35 else colors[int((b / bristles) * len(colors)) % len(colors)]
        col = _jitter(col, 10)
        paint = random.uniform(0.75, 1.0)
        decay = random.uniform(0.6, 1.4) * dryness
        start = int(random.uniform(0, 0.08) * n)
        end = int(n - random.uniform(0, 0.25 + dryness * 0.2) * n)
        lw = max(1, int(width / bristles * random.uniform(1.4, 2.8)))
        prev = None
        for i in range(start, end):
            t = i / n
            # taper both ends
            tp = min(1.0, t / taper if taper else 1, (1 - t) / taper if taper else 1)
            o = off * (0.35 + 0.65 * tp)
            p = path[i] + norm[i] * o
            paint_here = paint - decay * t + random.uniform(-0.25, 0.25) * dryness
            if paint_here > 0.15:
                if prev is not None:
                    a = int(255 * opacity * min(1, paint_here + 0.2))
                    draw.line([tuple(prev), tuple(p)], fill=col + (a,), width=lw)
                prev = p
            else:
                prev = None
    layer = layer.filter(ImageFilter.GaussianBlur(0.6))
    img.paste(layer, (0, 0), layer)
    return img


def pigment_wash(img: Image.Image, center, radius, color, seed=0, alpha=0.55, softness=0.35):
    """Soft organic bleed of pigment, like a watercolour or lime-wash bloom."""
    w, h = img.size
    n = value_noise(w, h, radius * 0.6, 4, seed)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dist = np.sqrt((xx - center[0]) ** 2 + (yy - center[1]) ** 2) / radius
    field = np.clip(1 - dist + (n - 0.5) * 0.9, 0, 1)
    field = np.clip((field - softness) / (1 - softness), 0, 1) ** 1.3
    grain = value_noise(w, h, 3, 1, seed + 9)
    field *= 0.8 + grain * 0.4
    a = (field * alpha)[..., None]
    base = np.asarray(img, np.float32)
    col = np.array(color, np.float32)[None, None]
    out = base * (1 - a) + col * a
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def multiply_texture(img: Image.Image, tex: Image.Image, amount=0.5):
    tex = tex.resize(img.size).convert("RGB")
    m = ImageChops.multiply(img, tex)
    return Image.blend(img, m, amount)


def grain(img: Image.Image, amount=6, seed=3):
    r = np.random.default_rng(seed)
    a = np.asarray(img, np.float32)
    a += r.normal(0, amount, a.shape[:2])[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def vignette(img: Image.Image, strength=0.35):
    w, h = img.size
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
    v = 1 - np.clip(d - 0.4, 0, 1) * strength
    a = np.asarray(img, np.float32) * v[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def save(img: Image.Image, path: str, quality=80, sizes=None):
    import os

    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, "WEBP", quality=quality, method=6)
