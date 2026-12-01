"""Painted plates: repaint any picture as gouache with real brush strokes (bristles, dry edges, ragged ends), the look of the
don-film backgrounds.  Port of op/paint.py from github.com/ChetasLua/don-film (author's permission, THIRD_PARTY.md).

    python3 engine/tools/gouache.py guide.png EP/plates/dusk.jpg [--sizes 28,13,6] [--seed 1] [--regions 9] [--flow 0.2]

guide   any picture: a frame of your own shot with the figures hidden (node engine/tools/still.js EP t guide.png), a layout
        drawn in flat colours, or a photo you are allowed to use.  Flat colour areas make the cleanest paintings.
--regions N   split the guide into N colour regions (k-means) and keep strokes inside their region, so silhouettes such as
              ridgelines, roofs and horizons stay crisp.  0 = strokes may cross every edge (softer, more painterly).
--sizes       brush half-widths in px, big to small.  Fewer/larger = looser; add a 4 for finer detail.
--flow        stroke direction: 'auto' follows the picture's edges; a number (radians) lays every stroke at that angle plus noise.
Output: JPEG (quality 92) the size of the guide.  Load it in a shot with PNT.plate(ctx,'dusk',...) (ENGINE.md, "Painted plates").
Cost: about 4 s for 1080x1920 on 2 CPUs (first run also compiles the brush with numba, ~20 s)."""
import argparse, sys, os, time
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gouache_paint as GP


def regions(img, k, seed):
    Z = cv2.resize(img, (img.shape[1] // 4, img.shape[0] // 4), interpolation=cv2.INTER_AREA).reshape(-1, 3).astype(np.float32)
    cv2.setRNGSeed(seed)
    _, _, C = cv2.kmeans(Z, k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, .5), 3, cv2.KMEANS_PP_CENTERS)
    d = ((img.reshape(-1, 1, 3) - C[None]) ** 2).sum(-1); lab = d.argmin(1).reshape(img.shape[:2]).astype(np.int32)
    return cv2.medianBlur(lab.astype(np.uint8), 5).astype(np.int32)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('guide'); ap.add_argument('out'); ap.add_argument('--sizes', default='28,13,6'); ap.add_argument('--seed', type=int, default=1)
    ap.add_argument('--regions', type=int, default=9); ap.add_argument('--flow', default='auto'); ap.add_argument('--aspect', type=float, default=4.0)
    ap.add_argument('--dry', type=float, default=.15); ap.add_argument('--texture', type=float, default=1.0, help='paper tooth + pigment mottling, 0 = none')
    a = ap.parse_args(); t = time.time()
    g = cv2.imread(a.guide, cv2.IMREAD_COLOR)
    if g is None: sys.exit('cannot read ' + a.guide)
    g = (g[..., ::-1].astype(np.float32) / 255.).copy(); h, w = g.shape[:2]
    lab = regions(g, a.regions, a.seed) if a.regions > 0 else None
    ang = None
    if a.flow != 'auto': ang = (np.full((h, w), float(a.flow), np.float32) + GP.fbm(h, w, (260, 90), seed=a.seed + 4) * .35).astype(np.float32)
    out = GP.repaint(g, sizes=tuple(int(s) for s in a.sizes.split(',')), seed=a.seed, lab=lab, angle=ang, aspect=a.aspect, dry=a.dry)
    if a.texture > 0:
        out = GP.mottle(out, .025 * a.texture, seed=a.seed + 2); out = GP.flat_dabs(out, 60, seed=a.seed + 3, amt=.025 * a.texture)
        out = out * GP.tooth(h, w, 5, .02 * a.texture)
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    cv2.imwrite(a.out, (np.clip(out, 0, 1)[..., ::-1] * 255 + .5).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 92])
    print('%s  %dx%d  %.1fs' % (a.out, w, h, time.time() - t))


if __name__ == '__main__':
    main()
