import math, random, os, sys

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

def w(name, s):
    open(os.path.join(OUT, name), 'w').write(s)
    print(name, len(s))

# ---------------- Calçada: irregular stones in a Rossio wave ----------------
def clip(poly, a, b, c):
    # keep a*x + b*y <= c
    out = []
    n = len(poly)
    for i in range(n):
        p, q = poly[i], poly[(i + 1) % n]
        fp = a * p[0] + b * p[1] - c
        fq = a * q[0] + b * q[1] - c
        if fp <= 0: out.append(p)
        if (fp < 0) != (fq < 0) and fp != fq:
            t = fp / (fp - fq)
            out.append((p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])))
    return out

def calcada(W, H, s, A, seed):
    rnd = random.Random(seed)
    pts = []
    rows = int(H / s); cols = int(W / s)
    for r in range(rows):
        for c in range(cols):
            off = (s / 2) if r % 2 else 0
            pts.append(((c * s + off + rnd.uniform(-.38, .38) * s) % W,
                        (r * s + s / 2 + rnd.uniform(-.38, .38) * s) % H))
    allp = [(x + dx * W, y + dy * H) for (x, y) in pts for dx in (-1, 0, 1) for dy in (-1, 0, 1)]
    cells = []
    for (px, py) in pts:
        poly = [(px - 3 * s, py - 3 * s), (px + 3 * s, py - 3 * s), (px + 3 * s, py + 3 * s), (px - 3 * s, py + 3 * s)]
        for (qx, qy) in allp:
            if (qx, qy) == (px, py): continue
            if abs(qx - px) > 3 * s or abs(qy - py) > 3 * s: continue
            a, b = qx - px, qy - py
            c = (qx * qx + qy * qy - px * px - py * py) / 2
            poly = clip(poly, a, b, c)
        cx = sum(p[0] for p in poly) / len(poly); cy = sum(p[1] for p in poly) / len(poly)
        gap = rnd.uniform(0.9, 1.5)
        sh = []
        for (x, y) in poly:
            d = math.hypot(x - cx, y - cy) or 1
            k = max(0, (d - gap)) / d
            sh.append((cx + (x - cx) * k + rnd.uniform(-.35, .35), cy + (y - cy) * k + rnd.uniform(-.35, .35)))
        # drop near-duplicate vertices
        clean = []
        for p in sh:
            if not clean or math.hypot(p[0] - clean[-1][0], p[1] - clean[-1][1]) > 1.2:
                clean.append(p)
        dark = ((cy - A * math.sin(2 * math.pi * cx / W)) % H) < H / 2
        cells.append((clean, dark, rnd.random() < .45))
    groups = {k: [] for k in ('d1', 'd2', 'l1', 'l2')}
    for poly, dark, alt in cells:
        key = ('d' if dark else 'l') + ('2' if alt else '1')
        for dx in (-W, 0, W):
            for dy in (-H, 0, H):
                xs = [p[0] + dx for p in poly]; ys = [p[1] + dy for p in poly]
                if max(xs) < 0 or min(xs) > W or max(ys) < 0 or min(ys) > H: continue
                groups[key].append('M' + ' '.join('%d %d' % (round(x), round(y)) for x, y in zip(xs, ys)) + 'Z')
    return groups

W, H = 200, 100
g = calcada(W, H, 12.5, 15, 7)
def calc_svg(joint, d1, d2, l1, l2):
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">' % (W, H, W, H)
            + '<rect width="%d" height="%d" fill="%s"/>' % (W, H, joint)
            + '<path fill="%s" d="%s"/>' % (l1, ''.join(g['l1']))
            + '<path fill="%s" d="%s"/>' % (l2, ''.join(g['l2']))
            + '<path fill="%s" d="%s"/>' % (d1, ''.join(g['d1']))
            + '<path fill="%s" d="%s"/>' % (d2, ''.join(g['d2']))
            + '</svg>')
w('calcada-light.svg', calc_svg('#CDC5B2', '#1B1E26', '#2B2F3A', '#F7F5EF', '#ECE8DE'))
w('calcada-dark.svg', calc_svg('#05070B', '#161B26', '#1E2431', '#BDB8AD', '#AAA59A'))

# ---------------- Stitched shield, uneven ----------------
def cubic(p0, p1, p2, p3, n=40):
    return [tuple((1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i] for i in (0, 1)) for t in [k / n for k in range(1, n + 1)]]

def line(p, q, n=30):
    return [(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n) for k in range(1, n + 1)]

def shield(x0, y0, x1, ymid, ybot, cx):
    # flat top, straight sides to ymid, rounded bottom to point (cx, ybot)
    pts = [(x0, y0)]
    pts += line((x0, y0), (x1, y0))
    pts += line((x1, y0), (x1, ymid))
    ww = x1 - x0; hh = ybot - ymid
    pts += cubic((x1, ymid), (x1, ymid + hh * .5), (cx + ww * .23, ybot - hh * .03), (cx, ybot))
    pts += cubic((cx, ybot), (cx - ww * .23, ybot - hh * .03), (x0, ymid + hh * .5), (x0, ymid))
    pts += line((x0, ymid), (x0, y0))
    return pts

def stitches(pts, rnd, dash, gap, jit, wob, width):
    # arc-length param
    L = [0]
    for i in range(1, len(pts)):
        L.append(L[-1] + math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
    tot = L[-1]
    def at(s):
        s = s % tot
        for i in range(1, len(L)):
            if L[i] >= s:
                t = (s - L[i - 1]) / ((L[i] - L[i - 1]) or 1)
                p, q = pts[i - 1], pts[i]
                return (p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1]))
        return pts[-1]
    out = []
    s = rnd.uniform(0, gap[1])
    start = s
    while s < start + tot - dash[0] - gap[0]:
        d = rnd.uniform(*dash)
        a = at(s); b = at(s + d); m = at(s + d / 2)
        nx, ny = -(b[1] - a[1]), b[0] - a[0]
        nl = math.hypot(nx, ny) or 1
        nx, ny = nx / nl, ny / nl
        j1 = rnd.uniform(-jit, jit); j2 = rnd.uniform(-jit, jit); wb = rnd.uniform(-wob, wob)
        A_ = (a[0] + nx * j1, a[1] + ny * j1); B_ = (b[0] + nx * j2, b[1] + ny * j2)
        C_ = (m[0] + nx * (wb + (j1 + j2) / 2) * 2, m[1] + ny * (wb + (j1 + j2) / 2) * 2)
        sw = rnd.uniform(*width)
        out.append((A_, C_, B_, sw))
        s += d + rnd.uniform(*gap)
    return out

def stitch_paths(st, color, frac=1.0, guide=None):
    n = len(st); k = round(n * frac)
    o = ''
    for i, (a, c, b, sw) in enumerate(st):
        if i < k:
            o += '<path d="M%.1f %.1fQ%.1f %.1f %.1f %.1f" stroke-width="%.1f"/>' % (a[0], a[1], c[0], c[1], b[0], b[1], sw)
    return '<g fill="none" stroke="%s" stroke-linecap="round">%s</g>' % (color, o)

rnd = random.Random(21)
outer = shield(8, 9, 112, 70, 132, 60)
inner = shield(30, 35, 90, 74, 111, 60)
st_outer = stitches(outer, rnd, (6.5, 13), (4.5, 8.5), .9, .7, (3.0, 4.0))
st_inner = stitches(inner, rnd, (5, 10), (3.5, 6.5), .8, .6, (2.6, 3.3))
quinas = []
for (qx, qy) in [(60, 51), (43, 70), (60, 70), (77, 70), (60, 89)]:
    q = shield(qx - 6.5, qy - 8, qx + 6.5, qy + 1, qy + 9, qx)
    quinas.append(stitches(q, rnd, (3, 5.5), (2.2, 3.6), .45, .35, (1.9, 2.4)))

def shield_svg(color, frac=1.0, guide=None):
    body = ''
    if guide:
        def poly(pts):
            return 'M' + ' '.join('%.1f %.1f' % p for p in pts) + 'Z'
        body += '<path d="%s %s" fill="none" stroke="%s" stroke-width="1.2" stroke-dasharray="1.5 3"/>' % (poly(outer), poly(inner), guide)
    # stitch order: outer, inner, quinas -> fraction applied across the whole sequence
    seq = st_outer + st_inner + [x for q in quinas for x in q]
    body += stitch_paths(seq, color, frac)
    return '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="140" viewBox="0 0 120 140">' + body + '</svg>'

w('shield-cobalt.svg', shield_svg('#1A4C9C'))
w('shield-light.svg', shield_svg('#8EB0EA'))
w('shield-white.svg', shield_svg('#FFFFFF'))
for i, f in enumerate((.34, .67, 1.0), 1):
    w('trust-%d-light.svg' % i, shield_svg('#1A4C9C', f, '#9AA3B5'))
    w('trust-%d-dark.svg' % i, shield_svg('#8EB0EA', f, '#4C5672'))

# favicon: solid
w('favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M3 3H29V17C29 25 23 30 16 30C9 30 3 25 3 17Z" fill="#1A4C9C"/><g fill="#fff"><rect x="14" y="8" width="4" height="4.5" rx="1.2"/><rect x="8.5" y="13.5" width="4" height="4.5" rx="1.2"/><rect x="14" y="13.5" width="4" height="4.5" rx="1.2"/><rect x="19.5" y="13.5" width="4" height="4.5" rx="1.2"/><rect x="14" y="19" width="4" height="4.5" rx="1.2"/></g></svg>')

# ---------------- Azulejo category tiles (48x48, four-fold, join at corners) ----------------
def tile(bg, b1, b2, body):
    return '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" fill="%s"/>%s</svg>' % (bg, body.replace('B1', b1).replace('B2', b2).replace('BG', bg))

corners = lambda r, col: ''.join('<circle cx="%d" cy="%d" r="%s" fill="%s"/>' % (x, y, r, col) for x in (0, 48) for y in (0, 48))
# Each category repeats its own object (drawn in a 100 box), with B2 roundels
# where four tiles meet. BG cuts the details, so they follow the theme.
obj = lambda body: corners(5, 'B2') + '<g transform="translate(10.5 10.5) scale(.27)">%s</g>' % body
motifs = {
    'vestuario': obj('<path d="M36 14L50 20L64 14L88 28L79 46L70 41V90H30V41L21 46L12 28Z" fill="B1"/><path d="M41 16L50 30L59 16" fill="none" stroke="BG" stroke-width="4"/><g fill="BG"><circle cx="50" cy="44" r="3"/><circle cx="50" cy="58" r="3"/><circle cx="50" cy="72" r="3"/></g>'),
    'calcado': obj('<g transform="translate(0 -9)"><g fill="B1"><path d="M7 71C5 61 11 55 23 54C35 53 45 49 53 40C57 36 61 35 66 37C74 41 80 40 86 36C89 34 91 37 91 40C92 50 93 60 93 71Z"/><path d="M5 73H94V80C94 82 93 84 91 84H72C70 84 69 82 69 80H10C7 80 5 77 5 73Z"/></g><path d="M7 72H93" stroke="BG" stroke-width="2.4"/><path d="M25 54C30 59 31 66 29 72" fill="none" stroke="BG" stroke-width="3"/><g stroke="BG" stroke-width="3.4" stroke-linecap="round"><path d="M45 50L52 53"/><path d="M50 45L57 48"/><path d="M55 40L61 43"/></g></g>'),
    'casa': obj('<path d="M32 14H68L80 50H20Z" fill="B1"/><path d="M24 38H76" stroke="BG" stroke-width="3.6"/><rect x="46" y="50" width="8" height="28" fill="B1"/><path d="M30 86C30 78 70 78 70 86V90H30Z" fill="B2"/>'),
    'mobiliario': obj('<path d="M26 8H36V50H74V59H68V92H61V60H39V92H32V59H26Z" fill="B1"/><path d="M31 18V44" stroke="BG" stroke-width="3.4"/>'),
    'ceramica': obj('<path d="M70 38C86 36 88 58 75 66" fill="none" stroke="B1" stroke-width="7"/><path d="M40 12H60V19C60 23 56 25 56 30C70 36 77 48 77 61C77 77 65 90 50 90C35 90 23 77 23 61C23 48 30 36 44 30C44 25 40 23 40 19Z" fill="B1"/><g fill="none" stroke="BG" stroke-width="3.6"><path d="M27 52Q50 60 73 52"/><path d="M26 70Q50 78 74 70"/></g>'),
    'alimentacao': obj('<path d="M50 10H62V24C62 28 70 32 70 42V86C70 89 68 91 65 91H47C44 91 42 89 42 86V42C42 32 50 28 50 24Z" fill="B1"/><rect x="46" y="54" width="20" height="18" rx="2" fill="BG"/><path d="M14 90C20 70 18 52 30 34" fill="none" stroke="B1" stroke-width="3.6"/><g fill="B2"><ellipse cx="22" cy="72" rx="9" ry="4" transform="rotate(-35 22 72)"/><ellipse cx="14" cy="58" rx="9" ry="4" transform="rotate(35 14 58)"/><ellipse cx="30" cy="52" rx="9" ry="4" transform="rotate(-50 30 52)"/></g><circle cx="22" cy="42" r="5" fill="B1"/>'),
    'cosmetica': obj('<rect x="14" y="34" width="38" height="11" rx="3" fill="B1"/><rect x="10" y="47" width="46" height="42" rx="7" fill="B1"/><path d="M20 64H46" stroke="BG" stroke-width="4"/><rect x="58" y="60" width="34" height="29" rx="9" fill="B2"/><g fill="none" stroke="B1" stroke-width="3.4"><circle cx="72" cy="46" r="6"/><circle cx="84" cy="34" r="3.6"/><circle cx="66" cy="28" r="2.8"/></g>'),
    'acessorios': obj('<path d="M34 42V32C34 18 66 18 66 32V42" fill="none" stroke="B1" stroke-width="7"/><path d="M18 40H82L88 85C88 88 86 90 83 90H17C14 90 12 88 12 85Z" fill="B1"/><rect x="43" y="50" width="14" height="9" rx="2" fill="BG"/>'),
    'joalharia': obj('<circle cx="50" cy="64" r="24" fill="none" stroke="B1" stroke-width="9"/><path d="M36 30L43 18H57L64 30L50 44Z" fill="B2" stroke="B1" stroke-width="3" stroke-linejoin="round"/><path d="M36 30H64" stroke="B1" stroke-width="3"/>'),
    'texteis': obj('<rect x="12" y="64" width="76" height="24" rx="5" fill="B1"/><rect x="18" y="42" width="64" height="20" rx="5" fill="B2"/><rect x="24" y="20" width="52" height="20" rx="5" fill="B1"/><g stroke="BG" stroke-width="3.6"><path d="M72 64V88"/><path d="M66 20V40"/></g>'),
    'bebidas': obj('<path d="M30 10H70C72 34 66 50 50 52C34 50 28 34 30 10Z" fill="B1"/><path d="M38 18C37 28 39 36 44 42" fill="none" stroke="BG" stroke-width="3.6" stroke-linecap="round"/><rect x="46" y="51" width="8" height="30" fill="B1"/><ellipse cx="50" cy="85" rx="20" ry="6" fill="B2"/>'),
    'crianca': obj('<g fill="B1"><circle cx="28" cy="28" r="13"/><circle cx="72" cy="28" r="13"/><circle cx="50" cy="56" r="32"/></g><g fill="B2"><circle cx="28" cy="28" r="6"/><circle cx="72" cy="28" r="6"/><ellipse cx="50" cy="68" rx="14" ry="10"/></g><g fill="BG"><circle cx="39" cy="48" r="4"/><circle cx="61" cy="48" r="4"/></g><ellipse cx="50" cy="63" rx="5" ry="4" fill="B1"/>'),
    'desporto': obj('<path d="M50 16L90 88H10Z" fill="B1"/><path d="M50 44L64 88H36Z" fill="BG"/><path d="M42 8L50 16L58 8" fill="none" stroke="B1" stroke-width="4" stroke-linecap="round"/><path d="M4 92H96" stroke="B2" stroke-width="5" stroke-linecap="round"/>'),
    'papelaria': obj('<path d="M50 26C40 17 24 17 10 22V84C24 79 40 79 50 87Z" fill="B1"/><path d="M50 26C60 17 76 17 90 22V84C76 79 60 79 50 87Z" fill="B2"/><g fill="none" stroke="BG" stroke-width="3.2" stroke-linecap="round"><path d="M18 36C27 33 35 33 42 37"/><path d="M18 50C27 47 35 47 42 51"/><path d="M18 64C27 61 35 61 42 65"/></g>'),
    'tecnologia': obj('<g stroke="B1" stroke-width="5"><path d="M36 12V88M50 12V88M64 12V88M12 36H88M12 50H88M12 64H88"/></g><rect x="24" y="24" width="52" height="52" rx="6" fill="B1"/><rect x="38" y="38" width="24" height="24" rx="3" fill="B2"/>'),
    'animais': obj('<g fill="B1"><ellipse cx="50" cy="66" rx="22" ry="18"/><ellipse cx="25" cy="44" rx="8" ry="11" transform="rotate(-25 25 44)"/><ellipse cx="41" cy="27" rx="8" ry="11" transform="rotate(-8 41 27)"/><ellipse cx="59" cy="27" rx="8" ry="11" transform="rotate(8 59 27)"/><ellipse cx="75" cy="44" rx="8" ry="11" transform="rotate(25 75 44)"/></g><ellipse cx="50" cy="70" rx="9" ry="6" fill="B2"/>'),
}
for k, body in motifs.items():
    w('tile-%s-light.svg' % k, tile('#F4F6FB', '#1A4C9C', '#7C9BD1', body))
    w('tile-%s-dark.svg' % k, tile('#16203A', '#8EB0EA', '#3E5A94', body))
