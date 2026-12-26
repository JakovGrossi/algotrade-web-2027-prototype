"""assets/brand/vortex-picture.png -> vortex-end.png and vortex-wide-picture.png -> vortex-wide.png: the same
pictures, whose edges come apart into strokes. The strokes run the way the picture's own do. Needs Pillow and NumPy."""
from pathlib import Path
import numpy as np
from PIL import Image

brand = Path(__file__).resolve().parent.parent / 'assets' / 'brand'
soft = lambda v, lo, hi: (lambda t: t * t * (3 - 2 * t))(np.clip((v - lo) / (hi - lo), 0, 1))


def blur(v, s):
    k = np.exp(-np.arange(-3 * s, 3 * s + 1) ** 2 / (2 * s * s)); k /= k.sum()
    for ax in (0, 1):
        pad = [(0, 0), (0, 0)]; pad[ax] = (3 * s, 3 * s)
        v = np.apply_along_axis(lambda m: np.convolve(m, k, 'valid'), ax, np.pad(v, pad, 'edge'))
    return v


def fade(src, out, cells, edges):
    a = np.asarray(Image.open(brand / src).convert('RGB')).astype(float)
    H, W = a.shape[:2]
    w, h = cells, round(cells * H / W)  # the artwork's cells
    row, col = np.arange(H) * h // H, np.arange(W) * w // W
    light = np.asarray(Image.fromarray(a.max(-1).astype('uint8')).resize((w, h), Image.BOX)).astype(float) / 255

    # which way the strokes run at every cell
    gy, gx = np.gradient(blur(light, 1))
    xx, yy, xy = blur(gx * gx, 9), blur(gy * gy, 9), blur(gx * gy, 9)
    angle = .5 * np.arctan2(2 * xy, xx - yy) + np.pi / 2
    dx, dy = np.cos(angle), np.sin(angle)

    # noise drawn out along them, spread evenly over 0..1
    noise = np.random.default_rng(27).random((h, w))
    total = noise.copy()
    for way in (1, -1):
        x, y = np.meshgrid(np.arange(w, dtype=float), np.arange(h, dtype=float)); px, py = way * dx, way * dy
        for _ in range(11):
            x, y = np.clip(x + px, 0, w - 1), np.clip(y + py, 0, h - 1)
            i, j = y.round().astype(int), x.round().astype(int)
            total += noise[i, j]
            turn = np.sign(dx[i, j] * px + dy[i, j] * py); turn[turn == 0] = 1  # a stroke has no front or back
            px, py = dx[i, j] * turn, dy[i, j] * turn
    grain = total.ravel().argsort().argsort().reshape(h, w) / (h * w)

    Y, X = (np.arange(h) + .5)[:, None] / h, (np.arange(w) + .5)[None, :] / w
    keep = edges(X, Y)
    keep, grain = keep[row][:, col][..., None], grain[row][:, col][..., None]
    bright = a.max(-1, keepdims=True) > 200
    out_px = np.where(keep >= .999, a, np.where(grain < keep, a, np.where(bright & (grain < keep + .1) & (keep > .03), 128, 0)))
    Image.fromarray(out_px.astype('uint8')).save(brand / out, optimize=True)


# the square one fades at the top, the bottom and the right; the wide one runs across the page and fades above and below
fade('vortex-picture.png', 'vortex-end.png', 203, lambda X, Y: soft(Y, .01, .3) * soft(1 - Y, .01, .42) * soft(1 - X, .17, .5))
# no straight cut: the strokes thin out with the distance from the eye of the vortex, the way the picture's own do
fade('vortex-wide-picture.png', 'vortex-wide.png', 360, lambda X, Y: soft(Y, .0, .3) * soft(1 - Y, .0, .3) * (1 - soft(np.hypot((X - .31) * 2.34, Y - .5), .30, .60)))
