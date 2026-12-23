"""Draws the pictures used by public/vu-tru.js (all original, computed from noise).
   python3 ve.py OUT_DIR [name ...]     needs numpy, scipy, pillow

   vt-may.webp    8 grey cloud puffs, 4 x 2 cells
   vt-xa.webp     8 small far galaxies, 4 x 2 cells
   vt-g0..2.webp  the discs of the Milky Way, Andromeda, Triangulum seen from above
   vt-n0..4.webp  five nebulae, each cut in 8 slices from front to back (4 x 2 cells, with alpha)
"""
import sys, numpy as np
from scipy import ndimage as nd
from PIL import Image

OUT = sys.argv[1]
ONLY = sys.argv[2:]
want = lambda n: not ONLY or n in ONLY
f32 = np.float32


def spec(shape, beta, seed, lo=1.0):
    """smooth random field with a power-law spectrum, mean 0, deviation 1"""
    r = np.random.default_rng(seed)
    F = np.fft.rfftn(r.standard_normal(shape).astype(f32))
    k = np.zeros(F.shape, f32)
    n0 = max(shape)
    for a, n in enumerate(shape):
        q = (np.fft.rfftfreq(n) if a == len(shape) - 1 else np.fft.fftfreq(n)) * n0
        s = [1] * len(shape)
        s[a] = len(q)
        k = k + (q.reshape(s) ** 2).astype(f32)
    k = np.sqrt(k)
    k[k < lo] = np.inf
    x = np.fft.irfftn(F * k ** (-beta), s=shape, axes=tuple(range(len(shape)))).astype(f32)
    return (x - x.mean()) / x.std()


ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
mix = lambda a, b, t: a + (b - a) * t
col = lambda *c: np.array(c, f32)


def save(img, name, q=82):
    a = np.clip(img * 255 + np.random.default_rng(1).random(img.shape[:2] + (1,)) - .5, 0, 255).astype(np.uint8)
    im = Image.fromarray(a if a.shape[2] > 1 else a[..., 0])
    im.save(f'{OUT}/{name}.webp', quality=q, method=6, alpha_quality=70, exact=False)
    print(name, im.size)


def grid3(n, d):
    y, x, z = np.meshgrid(np.linspace(1, -1, n, dtype=f32), np.linspace(-1, 1, n, dtype=f32),
                          np.linspace(-.5, .5, d, dtype=f32), indexing='ij')
    return x, y, z


# ---------------------------------------------------------------- nebulae
N, DZ, SL = 512, 96, 8


def slices(rho, emis, kabs, name, bright=1.0, edge=True, q=58):
    """rho: how much the gas hides, emis: light given off (rgb). 8 slices, nearest first"""
    x, y, _ = grid3(N, 1)
    r = np.sqrt(x[..., 0] ** 2 + y[..., 0] ** 2)
    vign = 1 - ss(.72, .985, r + .06 * spec((N, N), 1.7, 77)) if edge else 1
    sheet = np.zeros((N * 2, N * 4, 4), f32)
    step = DZ // SL
    for s in range(SL):
        a = slice(s * step, (s + 1) * step)
        T = np.ones((N, N), f32)
        C = np.zeros((N, N, 3), f32)
        for k in range(a.start, a.stop):
            t = np.exp(-kabs * rho[..., k] / DZ)
            C += (T * (1 - t) / np.maximum(kabs * rho[..., k] / DZ, 1e-5))[..., None] * emis(k) / DZ * bright
            T *= t
        A = (1 - T)
        C = 1 - np.exp(-C)                          # soft shoulder
        A = np.maximum(A, C.max(-1) * .55) * vign   # glowing gas hides a little of what is behind it
        C = C * np.asarray(vign)[..., None] if edge else C
        A = np.clip(A, 0, 1)
        rgb = np.where(A[..., None] > .003, C / np.maximum(A, .003)[..., None], 0)
        k2 = np.maximum(1, rgb.max(-1))             # colour stays inside 0..1: lift alpha where it glows
        A = np.clip(A * k2, 0, 1)
        rgb = np.where(A[..., None] > .003, C / np.maximum(A, .003)[..., None], 0)
        r0, c0 = divmod(s, 4)
        sheet[r0 * N:(r0 + 1) * N, c0 * N:(c0 + 1) * N] = np.dstack([np.clip(rgb, 0, 1), A])
    save(sheet, name, q)
    return sheet


def flat(sheet, name):
    """the slices put back together, to look at"""
    acc = np.zeros((N, N, 3), f32) + col(.02, .03, .08)
    for s in range(SL - 1, -1, -1):
        r0, c0 = divmod(s, 4)
        q = sheet[r0 * N:(r0 + 1) * N, c0 * N:(c0 + 1) * N]
        acc = acc * (1 - q[..., 3:]) + q[..., :3] * q[..., 3:]
    Image.fromarray((np.clip(acc, 0, 1) * 255).astype(np.uint8)).save(f'/tmp/w/shots/{name}.png')


def warped(shape, beta, seed, amt, base):
    w = [spec(shape, 2.3, seed + 10 + i) * amt for i in range(3)]
    idx = np.indices(shape, dtype=f32)
    return nd.map_coordinates(base, [(idx[i] + w[i]) for i in range(3)], order=1, mode='wrap').astype(f32)


def noise_pair(seed, amt=16):
    sh = (N, N, DZ)
    a = spec(sh, 2.15, seed, 2.6)
    b = 1 - np.minimum(1, np.abs(spec(sh, 1.95, seed + 1, 3)) * 1.1)       # ridges
    return warped(sh, 2, seed, amt, a), warped(sh, 2, seed + 5, amt * 1.4, b)


def orion():
    x, y, z = grid3(N, DZ)
    a, b = noise_pair(11)
    r = np.sqrt((x + .02) ** 2 + (y - .1) ** 2 + (z * 1.4 + .05) ** 2)
    bowl = np.exp(-((r - .46 - .1 * a) / .25) ** 2)
    veil = np.exp(-(r / .86) ** 5)
    rho = np.clip(bowl * (.45 + .8 * b) + .3 * a * veil + .16, 0, None) * veil
    dark = ss(.9, 1.9, a * .8 + 1.7 * np.exp(-(((x + .3) / .2) ** 2 + ((y - .36) / .13) ** 2))) * (z < .1) * veil
    hot = np.exp(-(r / .2) ** 2)
    i = .13 / (r * r + .035)

    def em(k):
        R, B, H, I, A = r[..., k], b[..., k], hot[..., k], i[..., k], a[..., k]
        c = mix(col(.75, .95, 1.0), col(1.0, .3, .55), ss(.14, .46, R + .06 * A)[..., None])
        c = mix(c, col(.42, .16, .85), ss(.5, .85, R + .08 * A)[..., None])
        c = mix(c, col(.25, .85, 1.0), (ss(.3, 1.2, A) * ss(.75, .25, R) * .7)[..., None])
        return c * (rho[..., k] * (np.minimum(I, 1.5) * .7 + .5) * (.2 + 2.1 * B ** 3))[..., None] + H[..., None] * col(.7, .85, 1) * .35
    return slices(rho * .75 + dark * 3.2, em, 3.0, 'vt-n0', 5.0)


def pillars():
    x, y, z = grid3(N, DZ)
    a, b = noise_pair(23, 12)
    fine = spec((N, N, DZ), 1.85, 24, 9)
    rho = np.zeros_like(x)
    lit = np.zeros_like(x)
    # three columns: foot x, lean, top, width, depth
    for px, ln, top, w, pz in [(-.36, .1, .66, .17, -.05), (.03, .1, .36, .13, .08), (.34, .04, .08, .1, -.14)]:
        h = (y + 1) / (top + 1)
        cx = px + ln * (y + 1) + .045 * np.sin(y * 5 + px * 9) + .018 * a
        wd = w * (1.25 - .62 * np.clip(h, 0, 1)) * (1 + .22 * np.sin(y * 9 + px * 5))
        d = np.sqrt((x - cx) ** 2 + (z * 1.15 - pz) ** 2) / wd
        d = np.maximum(d, 0) + ss(top - .13, top + .05, y) * 1.3
        c = ss(1.1, .84, d + .1 * a + .15 * fine - .1 * b)
        rho = np.maximum(rho, c)
        # light falls from above right: only the skin facing it glows
        side = np.clip((x - cx) / wd * .75 + (y - top + .42) * .75 + .22, 0, 1.2)
        lit = np.maximum(lit, c * ss(.25, 1.0, d + .16 * fine) * (.34 + 1.35 * side))
    base = ss(-.62, -1.05, y + .16 * a) * .5
    lit = np.maximum(lit, ss(-.5, -.95, y + .16 * a) * (.16 + .3 * np.clip(fine, 0, 1)))
    rho = np.maximum(rho, base)
    gas = np.clip(.5 + .3 * a + .5 * b ** 2 - .2, .08, None) * np.exp(-((x * x + y * y) / 1.0) ** 3)

    def em(k):
        L, F = lit[..., k], fine[..., k]
        g = gas[..., k] * (1 - rho[..., k])
        back = mix(col(.12, .5, .78), col(.62, .4, .85), ss(-.2, .8, x[..., k] * .8 + .25 * a[..., k])[..., None])
        back = mix(back, col(1, .66, .34), (ss(.15, -.9, y[..., k]) * .75)[..., None])
        body = mix(col(.62, .17, .12), col(1, .5, .17), np.clip(L * 1.5, 0, 1)[..., None])
        body = mix(body, col(1, .93, .72), ss(.62, 1.15, L)[..., None])
        return back * (g * .62)[..., None] + body * (rho[..., k] * (.42 + 4.6 * L ** 1.3) * (1 + .3 * F))[..., None]
    return slices(rho * 11 + gas * .3, em, 3.0, 'vt-n1', 5.4, q=62)


def crab():
    x, y, z = grid3(N, DZ)
    a, b = noise_pair(37, 20)
    b = 1 - np.minimum(1, np.abs(warped((N, N, DZ), 2, 38, 14, spec((N, N, DZ), 2.35, 39, 4))) * 1.5)
    b2 = 1 - np.minimum(1, np.abs(spec((N, N, DZ), 2.3, 41, 5)) * 1.7)
    r = np.sqrt((x / .86) ** 2 + (y / .68) ** 2 + (z * 1.5) ** 2)
    shell = np.exp(-((r - .74 - .07 * a) / .13) ** 2)
    web = ss(.62, .98, b) + .6 * ss(.7, 1, b2)
    inside = np.exp(-(r / .62) ** 3)
    rho = (shell * (.15 + 1.5 * web) + .45 * web * inside)

    def em(k):
        A, R, W2 = a[..., k], r[..., k], web[..., k]
        c = mix(col(1, .4, .16), col(1, .8, .32), ss(-.3, 1, A)[..., None])
        c = mix(c, col(.3, 1, .72), (ss(.4, 1.4, spec2 := b2[..., k] * 1.2 - A * .4) * .75)[..., None])
        c = mix(c, col(1, .22, .3), ss(.75, 1.0, R)[..., None] * .6)
        blue = col(.25, .52, 1) * (inside[..., k] * (.5 + .28 * A + .35 * b[..., k]))[..., None] * .42
        return c * (rho[..., k] * (.25 + W2 * 1.1))[..., None] + blue
    return slices(rho * 1.1, em, 3.0, 'vt-n2', 5.6)


def spider():
    x, y, z = grid3(N, DZ)
    a, b = noise_pair(53, 22)
    r = np.sqrt((x - .04) ** 2 + (y - .05) ** 2 + (z * 1.3) ** 2) + .001
    th = np.arctan2(y - .05, x - .04)
    legs = np.zeros_like(x)
    rg = np.random.default_rng(5)
    for j in range(11):                               # long bent strands, like legs and silk
        t0 = j / 11 * 2 * np.pi + rg.uniform(-.2, .2)
        bend = rg.uniform(-.9, .9)
        zz = rg.uniform(-.25, .25)
        d = np.angle(np.exp(1j * (th - t0 - bend * (r - .3) - .16 * a))).astype(f32) * r
        legs += np.exp(-(d / (.035 + .035 * b)) ** 2) * np.exp(-((z - zz * r) / .16) ** 2) * ss(.12, .3, r) * ss(1, .62, r)
    cave = np.exp(-((r - .36 - .06 * a) / .13) ** 2)
    rho = cave * (.4 + .9 * b ** 2) + legs * 1.1 + .28 * np.clip(a, 0, None) * np.exp(-(r / .75) ** 4)

    def em(k):
        R, B = r[..., k], b[..., k]
        c = mix(col(.45, .95, 1), col(1, .72, .5), ss(.22, .5, R)[..., None])
        c = mix(c, col(1, .28, .3), ss(.5, .86, R + .06 * a[..., k])[..., None])
        c = mix(c, col(.55, .35, 1), (ss(.4, 1.3, a[..., k]) * .55)[..., None])
        return c * (rho[..., k] * (.09 / (R * R + .06) + .5) * (.4 + 1.4 * B ** 2))[..., None] + \
            (np.exp(-(R / .16) ** 2) * 1.1)[..., None] * col(.55, .8, 1)
    return slices(rho * .9, em, 3.0, 'vt-n3', 4.6)


def nursery():
    x, y, z = grid3(N, DZ)
    a, b = noise_pair(71, 18)
    rg = np.random.default_rng(9)
    wall = np.zeros_like(x)
    glow = np.zeros_like(x)
    for _ in range(9):                                # soap-bubble caves blown by the young stars
        c = rg.uniform(-.48, .48, 3) * [1, 1, .5]
        R = rg.uniform(.16, .36)
        d = np.sqrt((x - c[0]) ** 2 + (y - c[1]) ** 2 + (z - c[2]) ** 2)
        wall += np.exp(-((d - R - .035 * a) / .035) ** 2)
        glow += np.exp(-(d / (R * .7)) ** 2)
    r = np.sqrt(x * x + y * y + (z * 1.3) ** 2)
    env = np.exp(-(r / .74) ** 4)
    rho = (np.minimum(wall, 1.6) * (.35 + .9 * b) + .3 * np.clip(a + .3, 0, None)) * env

    def em(k):
        A, G = a[..., k], np.minimum(glow[..., k], 1.5)
        c = mix(col(1, .26, .4), col(1, .58, .78), ss(-.4, 1, A)[..., None])
        c = mix(c, col(.42, .5, 1), (ss(.3, 1.2, G) * .7)[..., None])
        return c * (rho[..., k] * (.55 + G * 1.1) * (.4 + 1.2 * b[..., k] ** 2))[..., None] + \
            (G * env[..., k] * .1)[..., None] * col(.4, .6, 1)
    return slices(rho * .9, em, 3.0, 'vt-n4', 5.0)


# ---------------------------------------------------------------- cloud puffs
def puffs():
    n, d = 256, 64
    sheet = np.zeros((n * 2, n * 4, 1), f32)
    y, x, z = np.meshgrid(np.linspace(1, -1, n, dtype=f32), np.linspace(-1, 1, n, dtype=f32),
                          np.linspace(-.5, .5, d, dtype=f32), indexing='ij')
    for i in range(8):
        a = spec((n, n, d), 1.95, 100 + i, 2.5)
        a = nd.map_coordinates(a, [g + 9 * spec((n, n, d), 2.4, 200 + i * 3 + j, 2) for j, g in enumerate(np.indices((n, n, d), dtype=f32))], order=1, mode='wrap')
        rid = 1 - np.minimum(1, np.abs(spec((n, n, d), 1.75, 300 + i, 3)) * 1.1)
        sq = [1, 1.35, .8, 1.15, 1, 1.5, 1, 1.2][i]
        r = np.sqrt((x * 1.05) ** 2 + (y * sq) ** 2 + (z * 1.5) ** 2)
        rho = np.clip(ss(1.0, .1, r) * 1.2 + .3 * a - .4, 0, None) * ss(.99, .7, np.sqrt(x * x + y * y))
        if i < 6:
            T = np.ones((n, n), f32)
            C = np.zeros((n, n), f32)
            for k in range(d):
                t = np.exp(-rho[..., k] * 3.4 / d)
                C += T * (1 - t) * (.16 + 1.7 * rid[..., k] ** 3)
                T *= t
            v = 1 - np.exp(-C * 1.5)
        else:                                          # 6, 7: ragged dust
            v = 1 - np.exp(-(rho * (.3 + 1.2 * rid ** 2)).sum(-1) * 7 / d)
        e = np.maximum(np.abs(x[..., 0]), np.abs(y[..., 0]))
        v = np.clip(v, 0, 1) * ss(.99, .86, e)
        r0, c0 = divmod(i, 4)
        sheet[r0 * n:(r0 + 1) * n, c0 * n:(c0 + 1) * n, 0] = v
    save(sheet, 'vt-may', 84)


# ---------------------------------------------------------------- discs
def disc(n, arms, twist, P, seed, name, bar=0., ring=0., q=84):
    """arm k runs along angle = k/arms*2pi + log(9 r + 1) * twist, the same line the stars in vu-tru.js follow"""
    y, x = np.meshgrid(np.linspace(-1, 1, n, dtype=f32), np.linspace(-1, 1, n, dtype=f32), indexing='ij')
    x, y = x * 1.06, y * 1.06
    r = np.hypot(x, y)
    th = np.arctan2(y, x)
    ph = th - np.log(r * 9 + 1) * twist
    # noise sheared along the arms: sampled in (arm phase, radius)
    m = 1024
    def shear(beta, sd, su, sv):
        t = spec((m, m), beta, sd)
        u = (ph / (2 * np.pi) * m * su) % m
        v = (r * m * sv) % m
        return nd.map_coordinates(t, [v, u], order=1, mode='wrap')
    s1, s2, s3 = shear(1.5, seed, 1, .8), shear(1.2, seed + 1, 2, 1.3), shear(1.0, seed + 2, 3, 2.2)
    f1, f2 = spec((n, n), 1.35, seed + 3), spec((n, n), .95, seed + 4)
    wob = .2 * s1 + .1 * s2
    arm = lambda off, p: (.5 + .5 * np.cos((ph + off + wob) * arms)) ** p
    A = arm(0, 2.6) * (.55 + .45 * (.5 + .5 * np.cos((ph + wob) * arms / 2)) if arms % 2 == 0 else 1)
    body = A * (.62 + .3 * s2 + .22 * f1) + .13 + .05 * s3
    fall = np.exp(-(r / .72) ** 2.2) * ss(1.0, .74, r)
    body = np.clip(body, 0, None) * fall
    lane = arm(-.42, 9) * ss(.1, .24, r) * ss(.95, .6, r) * (.75 + .3 * s2)      # dust along the inner edge of each arm
    spur = ss(.75, 1.9, s3 + .5 * s2) * ss(.12, .3, r) * .5
    dust = np.clip(lane + spur, 0, .93)
    core = np.exp(-(r / .11) ** 1.25)
    if bar:
        cb, sb = np.cos(-.45), np.sin(-.45)
        xb, yb = x * cb - y * sb, x * sb + y * cb
        core = np.maximum(core, .8 * np.exp(-((xb / bar) ** 4 + (yb / .055) ** 2)))
    warm = np.exp(-(r / .3) ** 1.5)
    c = mix(col(*P[1]), col(*P[2]), ss(-.8, 1.1, s1)[..., None])
    c = mix(c, col(*P[0]), np.clip(warm * 1.1, 0, 1)[..., None])
    img = c * (body * 1.5)[..., None] * (1 - dust * .86)[..., None]
    img += col(*P[0]) * (core * 1.25 + warm * .2)[..., None] * (1 - dust * .5 * ss(.06, .16, r))[..., None]
    if ring:
        g = np.exp(-((r - .48 - .02 * s1) / .05) ** 2) * (.5 + .4 * s2 + .3 * f1)
        img += col(*P[2]) * (np.clip(g, 0, None) * ring)[..., None]
    # pink star nurseries and knots of blue stars sit on the arms
    k = ss(1.0, 2.6, f2 * .8 + .45 * f1 + .5 * s3) * arm(.1, 1.6) * ss(.13, .3, r) * fall * 2.1
    img += col(*P[3]) * k[..., None]
    k2 = ss(1.6, 3.0, f2[::-1] + .6 * f1) * arm(.02, 1.4) * ss(.16, .34, r) * fall * 2.2
    img += (col(*P[1]) * .4 + .6) * k2[..., None]
    l = img.mean(-1, keepdims=True)
    img = np.clip(l + (img - l) * 1.45, 0, None)
    img = 1 - np.exp(-img * 1.6)
    img *= ss(1.0, .82, r)[..., None]
    save(img, name, q)


# ---------------------------------------------------------------- far galaxies
def far():
    n = 128
    sheet = np.zeros((n * 2, n * 4, 3), f32)
    S = 2
    y, x = np.meshgrid(np.linspace(-1, 1, n * S, dtype=f32), np.linspace(-1, 1, n * S, dtype=f32), indexing='ij')
    for i, (tilt, rot, ar, tw, warm, cool) in enumerate([
            (1.3, .3, 2, 2.4, (1, .85, .62), (.5, .68, 1)), (2.6, -.6, 2, 2, (1, .8, .55), (.7, .7, 1)),
            (1.1, 1, 3, 1.8, (1, .95, .8), (.4, .85, 1)), (7, .4, 2, 2, (1, .78, .52), (.85, .6, .7)),
            (1.35, .8, 0, 0, (1, .82, .6), (1, .7, .5)), (1.8, -1.1, 4, 2.2, (1, .9, .75), (.8, .55, 1)),
            (1.05, 0, 2, 3, (1, .88, .7), (.55, .75, 1)), (5, -.35, 2, 2, (1, .85, .65), (.5, .7, 1))]):
        c, s = np.cos(rot), np.sin(rot)
        u, v = (x * c - y * s) * 1.08, (x * s + y * c) * tilt * 1.08
        r = np.hypot(u, v)
        th = np.arctan2(v, u)
        a = (.5 + .5 * np.cos((th - np.log(r * 9 + 1) * tw) * ar)) ** 2 if ar else np.ones_like(r) * .4
        b = np.exp(-(r / .42) ** 1.5) * (.12 + a) * (1 + .25 * spec((n * S, n * S), 1.2, 500 + i))
        k = np.exp(-(np.hypot(u, v * .55 if tilt > 4 else v) / .13) ** 1.2)
        img = col(*cool) * np.clip(b, 0, None)[..., None] * 1.1 + col(*warm) * (k * 1.5)[..., None]
        if tilt > 4:
            img *= (1 - .6 * np.exp(-((v - .05) / .1) ** 2) * ss(.75, .2, np.abs(u)))[..., None]
        img = (1 - np.exp(-img * 1.4)) * ss(.98, .7, np.hypot(x, y))[..., None]
        img = img.reshape(n, S, n, S, 3).mean((1, 3))
        r0, c0 = divmod(i, 4)
        sheet[r0 * n:(r0 + 1) * n, c0 * n:(c0 + 1) * n] = img
    save(sheet, 'vt-xa', 86)


NEB = dict(orion=orion, pillars=pillars, crab=crab, spider=spider, nursery=nursery)
for k, f in NEB.items():
    if want(k):
        s = f()
        try:
            flat(s, 'flat-' + k)
        except OSError:
            pass
if want('puffs'):
    puffs()
if want('g0'):
    disc(1024, 4, 2.15, [(1, .8, .5), (.42, .6, 1), (.74, .5, 1), (1, .3, .6)], 1, 'vt-g0', bar=.2)
if want('g1'):
    disc(1024, 2, 2.6, [(1, .85, .58), (.36, .58, 1), (.45, .88, 1), (1, .4, .75)], 21, 'vt-g1', ring=.75)
if want('g2'):
    disc(768, 3, 1.9, [(1, .93, .72), (.25, .88, .85), (.42, .68, 1), (1, .42, .75)], 41, 'vt-g2')
if want('far'):
    far()
