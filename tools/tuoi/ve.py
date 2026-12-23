"""Pictures behind the age choice (public/age.js).
  python3 tools/tuoi/ve.py                      the space picture, computed from the app's own planet maps
  python3 tools/tuoi/ve.py path/to/k00.webp     also crops the Đà Nẵng picture (a 3D render, see CREDITS.txt)
Both are square with the subject at (0.72, 0.5), so one crop rule fits a wide strip and a tall column."""
import sys
import numpy as np
from PIL import Image, ImageFilter
P = 'public/'
N, S = 1000, 2
W = N * S
rng = np.random.default_rng(7)

def smooth(n, seed):
    r = np.random.default_rng(seed); a = np.zeros((W, W))
    for o in range(5):
        k = n * 2 ** o
        a += np.asarray(Image.fromarray(r.random((k, k)).astype('f4')).resize((W, W), Image.BICUBIC)) / 2 ** o
    a -= a.min(); return a / a.max()

y, x = np.mgrid[0:W, 0:W] / W
# sky
c = np.zeros((W, W, 3)); t = (y * .75 + x * .25)[..., None]
c += np.array([.075, .055, .20]) * (1 - t) + np.array([.17, .07, .30]) * t
for col, seed, cx, cy, r in [([.85, .25, .62], 1, .9, .16, .42), ([.20, .42, .95], 2, .55, .92, .5), ([.55, .22, .85], 3, .35, .3, .45)]:
    m = np.clip(smooth(4, seed) * 1.7 - .55, 0, 1) * np.exp(-((x - cx) ** 2 + (y - cy) ** 2) / r ** 2 * 2.2)
    c += m[..., None] * np.array(col) * .75
star = np.zeros((W, W))
for _ in range(420):
    q, z = rng.integers(3, W - 3, 2); star[z, q] = rng.uniform(.4, 1) ** 2 * 2
star += np.asarray(Image.fromarray((star * 255 / 2).astype('u1')).filter(ImageFilter.GaussianBlur(1.6))).astype(float) / 255 * 5
for _ in range(16):
    q, z = rng.uniform(0, 1, 2); d = np.hypot(x - q, y - z); star += np.exp(-(d / .0022) ** 2) * 1.2 + np.exp(-(d / .008) ** 2) * .22
c += star[..., None] * np.array([1, .96, .92])

def ball(cx, cy, R, tex, spin, roll, tilt, light, gain=1.):
    u, v = (x - cx) / R, -(y - cy) / R; r2 = u * u + v * v; w = np.sqrt(np.clip(1 - r2, 0, 1))
    n = np.stack([u, v, w], -1)
    cr, sr = np.cos(roll), np.sin(roll); a = np.stack([cr * n[..., 0] + sr * n[..., 1], -sr * n[..., 0] + cr * n[..., 1], n[..., 2]], -1)
    ct, st = np.cos(tilt), np.sin(tilt); a = np.stack([a[..., 0], ct * a[..., 1] + st * a[..., 2], -st * a[..., 1] + ct * a[..., 2]], -1)
    T = np.asarray(Image.open(P + tex).convert('RGB')).astype(float) / 255; h, k = T.shape[:2]
    lo = ((np.arctan2(a[..., 0], a[..., 2]) / 2 / np.pi + spin) % 1 * k).astype(int) % k; la = np.clip((.5 - np.arcsin(np.clip(a[..., 1], -1, 1)) / np.pi) * h, 0, h - 1).astype(int)
    L = np.array(light) / np.linalg.norm(light); d = np.clip(n @ L, 0, 1); rim = (1 - w) ** 3
    col = T[la, lo] ** 1.15 * (d[..., None] ** .8 * 1.12 * gain + .05) + rim[..., None] * d[..., None] * np.array([1, .8, .6]) * .35
    return col, np.clip((1 - np.sqrt(r2)) * R * W + .5, 0, 1)

L = [-.75, .5, .55]
def put(col, al):
    global c; c = c * (1 - al[..., None]) + col * al[..., None]
put(*ball(.93, .2, .045, 'sol-neptune.webp', .2, .2, 0, L, 1.3))
put(*ball(.43, .83, .03, 'sol-mars.webp', .4, 0, 0, L, 1.2))
# Saturn with its rings
cx, cy, R, roll, tilt = .72, .5, .15, .32, .40
dx, dy = x - cx, -(y - cy); a = np.cos(roll) * dx + np.sin(roll) * dy; b = -np.sin(roll) * dx + np.cos(roll) * dy
rr = np.hypot(a, b / np.sin(tilt)) / R; g = np.asarray(Image.open(P + 'sol-ring.webp')).astype(float)[0] / 255
f = (rr - 1.24) / (2.27 - 1.24); i = np.clip(f * 2047, 0, 2047).astype(int); ring, ra = g[i, :3] * np.array([1.12, 1.0, .84]), g[i, 3] * ((f > 0) & (f < 1)) * .96
# the planet's shadow on the far side of the rings
behind = (b > 0) & (a > 0) & (np.hypot(a - .55 * R, b / np.sin(tilt) - 1.45 * R) < .95 * R)
soft = np.asarray(Image.fromarray((behind * 255).astype('u1')).filter(ImageFilter.GaussianBlur(5 * S))).astype(float) / 255
ring = ring * (1 - .72 * soft[..., None])
put(ring, ra * (b > 0)); col, al = ball(cx, cy, R, 'sol-saturn.webp', .1, roll, tilt, L, 1.15); col *= np.array([1.1, .97, .78])
band = np.exp(-((np.hypot(a, (b + .055 * R) / np.sin(tilt * 1.15)) / R - 1.3) / .16) ** 2) * (b < .1 * R); put(col * (1 - .45 * band[..., None]), al); put(ring, ra * (b <= 0))
c = 1 - np.exp(-c * 1.45); c = c / (1 - np.exp(-1.45)); im = Image.fromarray((np.clip(c, 0, 1) ** .92 * 255).astype('u1')).resize((N, N), Image.LANCZOS)
im.save(P + 'age-vu-tru.webp', quality=80, method=6)
if len(sys.argv) > 1:
    k = Image.open(sys.argv[1]).convert('RGB'); s = 860; k.crop((290, 190, 290 + 900, 190 + 900)).resize((s, s), Image.LANCZOS).save(P + 'age-da-nang.webp', quality=76, method=6)
