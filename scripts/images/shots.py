"""Render screenshot-style illustrations (spreadsheets, terminals, dialogs ...) from specs.
All text comes from the spec, so nothing is garbled."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

F = 'C:/Windows/Fonts/'
S = 2  # supersampling


def font(name, size):
    return ImageFont.truetype(F + name, int(size * S))


UI = lambda s: font('segoeui.ttf', s)
UIB = lambda s: font('seguisb.ttf', s)
UIBOLD = lambda s: font('segoeuib.ttf', s)
CAL = lambda s: font('calibri.ttf', s)
CALB = lambda s: font('calibrib.ttf', s)
MONO = lambda s: font('consola.ttf', s)
MONOB = lambda s: font('consolab.ttf', s)
ARIAL = lambda s: font('arial.ttf', s)
ARIALB = lambda s: font('arialbd.ttf', s)

def P(v):
    return int(v * S)


def tw(d, t, f):
    return d.textlength(t, font=f)


def fit(d, t, f, w):
    if tw(d, t, f) <= w:
        return t
    while t and tw(d, t + '…', f) > w:
        t = t[:-1]
    return t + '…'


def wrap(d, text, f, w):
    out, cur = [], ''
    for word in text.split(' '):
        x = (cur + ' ' + word).strip()
        if tw(d, x, f) <= w:
            cur = x
        else:
            if cur:
                out.append(cur)
            cur = word
    if cur:
        out.append(cur)
    return out


# ------------------------------------------------------------------ window chrome
def win_frame(w, h, title, kind='win', bar=None):
    """Return (img, draw, content_top). Sizes in logical px."""
    im = Image.new('RGB', (P(w), P(h)), 'white')
    d = ImageDraw.Draw(im)
    if kind == 'mac':
        d.rectangle([0, 0, P(w), P(38)], fill=bar or (236, 236, 236))
        for i, c in enumerate([(255, 95, 87), (254, 188, 46), (40, 200, 64)]):
            d.ellipse([P(14 + i * 20), P(13), P(26 + i * 20), P(25)], fill=c)
        f = UIB(13)
        d.text((P(w / 2) - tw(d, title, f) / 2, P(10)), title, font=f, fill=(60, 60, 60))
        return im, d, 38
    if kind == 'term':
        d.rectangle([0, 0, P(w), P(36)], fill=bar or (44, 44, 44))
        f = UI(12.5)
        d.text((P(14), P(9)), title, font=f, fill=(220, 220, 220))
        _caption_buttons(d, w, (220, 220, 220), 36)
        return im, d, 36
    d.rectangle([0, 0, P(w), P(34)], fill=bar or (243, 243, 243))
    f = UI(12.5)
    d.text((P(14), P(8)), title, font=f, fill=(30, 30, 30))
    _caption_buttons(d, w, (60, 60, 60), 34)
    return im, d, 34


def _caption_buttons(d, w, col, h):
    y = P(h / 2)
    x = P(w - 22)
    d.line([x - P(5), y - P(5), x + P(5), y + P(5)], fill=col, width=P(1.2))
    d.line([x - P(5), y + P(5), x + P(5), y - P(5)], fill=col, width=P(1.2))
    x = P(w - 68)
    d.rectangle([x - P(5), y - P(5), x + P(5), y + P(5)], outline=col, width=P(1.1))
    x = P(w - 114)
    d.line([x - P(5), y, x + P(5), y], fill=col, width=P(1.2))


# ------------------------------------------------------------------ spreadsheet
def col_letter(i):
    s = ''
    i += 1
    while i:
        i, r = divmod(i - 1, 26)
        s = chr(65 + r) + s
    return s


def sheet(spec):
    """spec: app ('excel'|'sheets'), file, tab, namebox, formula, cols(widths), rows(list of lists),
    first_row(1), first_col(0), header_rows(set of row idx to bold), fills {(r,c):hex}, fonts {(r,c):hex},
    sel (r,c) or (r1,c1,r2,c2), dropdown {'cell':(r,c),'items':[..],'hi':idx}, sheets [..], width, align {(c):'r'}"""
    app = spec.get('app', 'excel')
    cols = spec['cols']
    rows = spec['rows']
    rh = 22
    rn_w = 36
    W = spec.get('width', rn_w + sum(cols) + 2)
    if W < 600 and 'width' not in spec:
        cols = list(cols)
        cols[-1] += 600 - W
        W = 600
    if spec.get('notes'):
        _t = ImageDraw.Draw(Image.new('RGB', (10, 10)))
        W += max(_t.textlength(n[2], font=UI(12)) / S for n in spec['notes']) + 40
    ribbon_h = 64 if app == 'excel' else 0
    menu_h = 30 if app == 'excel' else 62
    fbar_h = 28
    head_h = 21
    tabs_h = 26
    H = 34 + menu_h + ribbon_h + fbar_h + head_h + rh * (len(rows) + spec.get('extra_rows', 2)) + tabs_h
    title = spec.get('file', 'Book1.xlsx') + (' - Excel' if app == 'excel' else '')
    if app == 'excel':
        im, d, y = win_frame(W, H, title, bar=(33, 115, 70))
        # recolor title text white
        d.rectangle([0, 0, P(W), P(34)], fill=(33, 115, 70))
        d.text((P(14), P(8)), title, font=UI(12.5), fill='white')
        _caption_buttons(d, W, (255, 255, 255), 34)
        # tabs
        d.rectangle([0, P(y), P(W), P(y + menu_h)], fill=(33, 115, 70))
        x = 12
        for t in ['File', 'Home', 'Insert', 'Page Layout', 'Formulas', 'Data', 'Review', 'View']:
            f = UI(12.5)
            if t == spec.get('tab', 'Home'):
                d.rectangle([P(x - 8), P(y + 4), P(x + tw(d, t, f) / S + 8), P(y + menu_h)], fill=(243, 243, 243))
                d.text((P(x), P(y + 7)), t, font=f, fill=(33, 115, 70))
            else:
                d.text((P(x), P(y + 7)), t, font=f, fill='white')
            x += tw(d, t, f) / S + 22
        y += menu_h
        d.rectangle([0, P(y), P(W), P(y + ribbon_h)], fill=(243, 243, 243))
        x = 14
        for g in spec.get('ribbon', ['Clipboard', 'Font', 'Alignment', 'Number', 'Styles', 'Cells', 'Editing']):
            f = UI(11)
            gw = max(70, tw(d, g, f) / S + 26)
            hl = g == spec.get('ribbon_hl')
            if hl:
                d.rounded_rectangle([P(x - 4), P(y + 6), P(x + gw - 6), P(y + ribbon_h - 6)], radius=P(4), fill=(214, 236, 222), outline=(33, 115, 70), width=P(1))
            for k in range(3):
                d.rounded_rectangle([P(x + 4 + k * 18), P(y + 12), P(x + 18 + k * 18), P(y + 30)], radius=P(2), fill=(200, 200, 200) if not hl else (120, 170, 140))
            d.text((P(x), P(y + ribbon_h - 22)), g, font=f, fill=(80, 80, 80))
            x += gw
            d.line([P(x - 6), P(y + 8), P(x - 6), P(y + ribbon_h - 8)], fill=(215, 215, 215), width=P(1))
        y += ribbon_h
        grid_col = (225, 225, 225)
        head_bg = (243, 243, 243)
        sel_col = (33, 115, 70)
        cf = CAL(14)
        cfb = CALB(14)
    else:
        im, d, y = win_frame(W, H, spec.get('file', 'Untitled spreadsheet') + ' - Google Sheets', bar=(241, 243, 244))
        d.rectangle([0, P(y), P(W), P(y + menu_h)], fill='white')
        d.rounded_rectangle([P(14), P(y + 8), P(34), P(y + 32)], radius=P(3), fill=(15, 157, 88))
        d.rectangle([P(18), P(y + 14), P(30), P(y + 26)], fill='white')
        d.text((P(44), P(y + 6)), spec.get('file', 'Untitled spreadsheet'), font=UI(15), fill=(32, 33, 36))
        x = 44
        for t in ['File', 'Edit', 'View', 'Insert', 'Format', 'Data', 'Tools', 'Extensions', 'Help']:
            f = UI(12.5)
            col = (32, 33, 36)
            if t == spec.get('tab'):
                d.rounded_rectangle([P(x - 5), P(y + 33), P(x + tw(d, t, f) / S + 5), P(y + 55)], radius=P(4), fill=(232, 240, 254))
            d.text((P(x), P(y + 35)), t, font=f, fill=col)
            x += tw(d, t, f) / S + 16
        y += menu_h
        grid_col = (226, 227, 227)
        head_bg = (248, 249, 250)
        sel_col = (26, 115, 232)
        cf = ARIAL(12.5)
        cfb = ARIALB(12.5)
    # formula bar
    d.rectangle([0, P(y), P(W), P(y + fbar_h)], fill='white')
    d.line([0, P(y + fbar_h), P(W), P(y + fbar_h)], fill=(210, 210, 210), width=P(1))
    d.rectangle([P(6), P(y + 4), P(86), P(y + fbar_h - 4)], outline=(200, 200, 200), width=P(1))
    d.text((P(12), P(y + 6)), spec.get('namebox', 'A1'), font=UI(12), fill=(40, 40, 40))
    d.text((P(98), P(y + 4)), 'fx', font=font('seguisb.ttf', 13) if False else UI(13), fill=(120, 120, 120))
    d.line([P(118), P(y + 5), P(118), P(y + fbar_h - 5)], fill=(210, 210, 210), width=P(1))
    d.text((P(126), P(y + 5)), fit(d, spec.get('formula', ''), MONO(12.5) if spec.get('formula', '').startswith('=') else UI(12.5), P(W - 140)),
           font=MONO(12.5) if spec.get('formula', '').startswith('=') else UI(12.5), fill=(20, 20, 20))
    y += fbar_h
    # column headers
    fc = spec.get('first_col', 0)
    fr = spec.get('first_row', 1)
    d.rectangle([0, P(y), P(W), P(y + head_h)], fill=head_bg)
    xs = [rn_w]
    for w in cols:
        xs.append(xs[-1] + w)
    sel = spec.get('sel')
    selcols = set()
    selrows = set()
    if sel:
        if len(sel) == 2:
            sel = (sel[0], sel[1], sel[0], sel[1])
        selcols = set(range(sel[1], sel[3] + 1))
        selrows = set(range(sel[0], sel[2] + 1))
    for i, w in enumerate(cols):
        L = col_letter(fc + i)
        if i in selcols:
            d.rectangle([P(xs[i]), P(y), P(xs[i + 1]), P(y + head_h)], fill=(210, 230, 216) if app == 'excel' else (211, 227, 253))
        d.text((P(xs[i] + w / 2) - tw(d, L, UI(11.5)) / 2, P(y + 3)), L, font=UI(11.5), fill=(90, 90, 90))
        d.line([P(xs[i + 1]), P(y), P(xs[i + 1]), P(y + head_h)], fill=(210, 210, 210), width=P(1))
    y += head_h
    nrows = len(rows) + spec.get('extra_rows', 2)
    gy = y
    fills = spec.get('fills', {})
    fonts = spec.get('fonts', {})
    bold = spec.get('bold', {0})
    align = spec.get('align', {})
    for r in range(nrows):
        yy = gy + r * rh
        d.rectangle([0, P(yy), P(rn_w), P(yy + rh)], fill=(210, 230, 216) if r in selrows and app == 'excel' else ((211, 227, 253) if r in selrows else head_bg))
        n = spec['row_labels'][r] if 'row_labels' in spec and r < len(spec['row_labels']) else str(fr + r)
        d.text((P(rn_w / 2) - tw(d, n, UI(11.5)) / 2, P(yy + 3)), n, font=UI(11.5), fill=(90, 90, 90))
        for c in range(len(cols)):
            if (r, c) in fills:
                d.rectangle([P(xs[c]), P(yy), P(xs[c + 1]), P(yy + rh)], fill=fills[(r, c)])
            elif ('row', r) in fills:
                d.rectangle([P(xs[c]), P(yy), P(xs[c + 1]), P(yy + rh)], fill=fills[('row', r)])
            d.rectangle([P(xs[c]), P(yy), P(xs[c + 1]), P(yy + rh)], outline=grid_col, width=1)
            if r < len(rows) and c < len(rows[r]):
                v = str(rows[r][c])
                f = cfb if r in bold else cf
                col = fonts.get((r, c), (20, 20, 20))
                vv = fit(d, v, f, P(cols[c] - 8))
                isnum = v.replace(',', '').replace('.', '').replace('-', '').replace('$', '').replace('%', '').isdigit()
                if align.get(c) == 'r' or (isnum and align.get(c) != 'l' and r not in bold):
                    d.text((P(xs[c + 1] - 5) - tw(d, vv, f), P(yy + 3)), vv, font=f, fill=col)
                else:
                    d.text((P(xs[c] + 5), P(yy + 3)), vv, font=f, fill=col)
        d.line([0, P(yy + rh), P(rn_w), P(yy + rh)], fill=(210, 210, 210), width=P(1))
        if spec.get('hidden_after') == r:
            d.line([0, P(yy + rh - 2), P(rn_w), P(yy + rh - 2)], fill=(120, 120, 120), width=P(1))
            d.line([0, P(yy + rh + 1), P(rn_w), P(yy + rh + 1)], fill=(120, 120, 120), width=P(1))
    if sel:
        x1, y1 = xs[sel[1]], gy + sel[0] * rh
        x2, y2 = xs[sel[3] + 1], gy + (sel[2] + 1) * rh
        if sel[0] != sel[2] or sel[1] != sel[3]:
            ov = Image.new('RGBA', im.size, (0, 0, 0, 0))
            od = ImageDraw.Draw(ov)
            od.rectangle([P(x1), P(y1), P(x2), P(y2)], fill=(33, 115, 70, 28) if app == 'excel' else (26, 115, 232, 28))
            im.paste(Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB'))
            d = ImageDraw.Draw(im)
        d.rectangle([P(x1), P(y1), P(x2), P(y2)], outline=sel_col, width=P(2))
        d.rectangle([P(x2 - 3), P(y2 - 3), P(x2 + 3), P(y2 + 3)], fill=sel_col)
    dd = spec.get('dropdown')
    if dd:
        r, c = dd['cell']
        x2 = xs[c + 1]
        yy = gy + r * rh
        d.rectangle([P(x2 - 18), P(yy + 2), P(x2 - 2), P(yy + rh - 2)], fill=(240, 240, 240), outline=(170, 170, 170), width=P(1))
        d.polygon([(P(x2 - 14), P(yy + 9)), (P(x2 - 6), P(yy + 9)), (P(x2 - 10), P(yy + 14))], fill=(60, 60, 60))
        items = dd['items']
        lw = max(cols[c], 140)
        ly = yy + rh
        d.rectangle([P(xs[c]), P(ly), P(xs[c] + lw), P(ly + 22 * len(items) + 6)], fill='white', outline=(150, 150, 150), width=P(1))
        for k, it in enumerate(items):
            if k == dd.get('hi', -1):
                d.rectangle([P(xs[c] + 2), P(ly + 3 + k * 22), P(xs[c] + lw - 2), P(ly + 25 + k * 22)], fill=(205, 232, 255))
            d.text((P(xs[c] + 8), P(ly + 5 + k * 22)), it, font=cf, fill=(20, 20, 20))
    for note in spec.get('notes', []):
        # small comment-like callout box near a cell: (r,c,text)
        r, c, text = note
        x = xs[min(c + 1, len(cols))] + 8
        yy = gy + r * rh - 4
        f = UI(12)
        wdt = tw(d, text, f) / S + 20
        d.rounded_rectangle([P(x), P(yy), P(x + wdt), P(yy + 26)], radius=P(4), fill=(255, 250, 220), outline=(200, 180, 90), width=P(1))
        d.text((P(x + 10), P(yy + 4)), text, font=f, fill=(60, 50, 10))
    # sheet tabs
    ty = gy + nrows * rh
    d.rectangle([0, P(ty), P(W), P(H)], fill=head_bg)
    x = 46
    for k, s in enumerate(spec.get('sheets', ['Sheet1'])):
        f = UI(12)
        wdt = tw(d, s, f) / S + 26
        if k == 0:
            d.rectangle([P(x), P(ty), P(x + wdt), P(H - 2)], fill='white')
            d.line([P(x + 6), P(H - 4), P(x + wdt - 6), P(H - 4)], fill=sel_col, width=P(2))
        d.text((P(x + 13), P(ty + 4)), s, font=f, fill=(40, 40, 40))
        x += wdt + 4
    return im


# ------------------------------------------------------------------ terminal
def terminal(spec):
    """spec: title, style ('linux'|'ps'|'cmd'), lines [('p', cmd) | ('o', text) | ('c', comment)], user, host, cwd, width"""
    style = spec.get('style', 'linux')
    W = spec.get('width', 860)
    lines = spec['lines']
    lh = 21
    H = 36 + 18 + lh * (len(lines) + 1) + 10
    bg = {'linux': (30, 30, 30), 'ps': (12, 12, 12), 'cmd': (12, 12, 12)}[style]
    im, d, y = win_frame(W, H, spec.get('title', 'Terminal'), kind='mac' if spec.get('mac') else 'term', bar=(54, 54, 54) if style == 'linux' else (32, 32, 32))
    if spec.get('mac'):
        d.text((P(W / 2) - tw(d, spec.get('title', ''), UIB(13)) / 2, P(10)), spec.get('title', ''), font=UIB(13), fill=(220, 220, 220))
    d.rectangle([0, P(y), P(W), P(H)], fill=bg)
    f = MONO(14)
    y += 14
    user = spec.get('user', 'admin')
    host = spec.get('host', 'web01')
    cwd = spec.get('cwd', '~')
    for kind, text in lines:
        x = 16
        if kind == 'p':
            if style == 'linux':
                pr1 = f'{user}@{host}'
                d.text((P(x), P(y)), pr1, font=MONOB(14), fill=(138, 226, 52))
                x += tw(d, pr1, MONOB(14)) / S
                d.text((P(x), P(y)), ':', font=f, fill=(220, 220, 220))
                x += tw(d, ':', f) / S
                d.text((P(x), P(y)), cwd, font=MONOB(14), fill=(114, 159, 207))
                x += tw(d, cwd, MONOB(14)) / S
                d.text((P(x), P(y)), '$ ', font=f, fill=(220, 220, 220))
                x += tw(d, '$ ', f) / S
            else:
                pr = spec.get('prompt', 'PS C:\\Users\\Alex> ' if style == 'ps' else 'C:\\Users\\Alex>')
                d.text((P(x), P(y)), pr, font=f, fill=(204, 204, 204))
                x += tw(d, pr, f) / S
            d.text((P(x), P(y)), fit(d, text, f, P(W - x - 12)), font=f, fill=(242, 242, 242) if style != 'ps' else (255, 255, 160))
        elif kind == 'c':
            d.text((P(x), P(y)), text, font=f, fill=(128, 128, 128))
        else:
            col = (204, 204, 204)
            if text.startswith('!'):
                text, col = text[1:], (240, 100, 90)
            if text.startswith('+'):
                text, col = text[1:], (138, 226, 52)
            d.text((P(x), P(y)), fit(d, text, f, P(W - 28)), font=f, fill=col)
        y += lh
    # cursor
    d.rectangle([P(16), P(y + 2), P(25), P(y + 18)], fill=(200, 200, 200))
    return im


# ------------------------------------------------------------------ dialog / settings
def dialog(spec):
    """Windows dialog. spec: title, width, items: list of
    ('text', str) ('label', str) ('check', str, bool) ('radio', str, bool) ('field', label, value)
    ('select', label, value) ('list', [..], hi) ('tabs', [..], active) ('buttons', [..], primary_idx) ('sep',)"""
    W = spec.get('width', 520)
    tmp = ImageDraw.Draw(Image.new('RGB', (10, 10)))
    f = UI(13)
    hs = []
    for it in spec['items']:
        k = it[0]
        if k == 'text':
            hs.append(len(wrap(tmp, it[1], f, P(W - 48))) * 20 + 8)
        elif k == 'list':
            hs.append(len(it[1]) * 24 + 14)
        elif k == 'tabs':
            hs.append(36)
        elif k == 'buttons':
            hs.append(52)
        elif k == 'sep':
            hs.append(14)
        elif k in ('field', 'select'):
            hs.append(36)
        else:
            hs.append(28)
    H = 34 + 16 + sum(hs) + 8
    im, d, y = win_frame(W, H, spec['title'])
    d.rectangle([0, P(y), P(W), P(H)], fill=(249, 249, 249))
    d.rectangle([0, 0, P(W) - 1, P(H) - 1], outline=(160, 160, 160), width=P(1))
    y += 16
    acc = spec.get('accent', (0, 95, 184))
    for it, h in zip(spec['items'], hs):
        k = it[0]
        x = 24
        if k == 'text':
            for ln in wrap(d, it[1], f, P(W - 48)):
                d.text((P(x), P(y)), ln, font=f, fill=(30, 30, 30))
                y += 20
            y += 8
            continue
        if k == 'label':
            d.text((P(x), P(y + 4)), it[1], font=UIBOLD(13), fill=(30, 30, 30))
        elif k == 'check':
            on = it[2]
            d.rounded_rectangle([P(x), P(y + 5), P(x + 16), P(y + 21)], radius=P(3), fill=acc if on else 'white', outline=acc if on else (120, 120, 120), width=P(1))
            if on:
                d.line([P(x + 4), P(y + 13), P(x + 7), P(y + 17), P(x + 13), P(y + 9)], fill='white', width=P(2))
            d.text((P(x + 26), P(y + 3)), it[1], font=f, fill=(30, 30, 30))
        elif k == 'radio':
            on = it[2]
            d.ellipse([P(x), P(y + 5), P(x + 16), P(y + 21)], fill='white', outline=acc if on else (120, 120, 120), width=P(1.5))
            if on:
                d.ellipse([P(x + 4), P(y + 9), P(x + 12), P(y + 17)], fill=acc)
            d.text((P(x + 26), P(y + 3)), it[1], font=f, fill=(30, 30, 30))
        elif k in ('field', 'select'):
            lab = it[1]
            d.text((P(x), P(y + 8)), lab, font=f, fill=(30, 30, 30))
            fx = x + max(120, tw(d, lab, f) / S + 14)
            d.rectangle([P(fx), P(y + 4), P(W - 24), P(y + 30)], fill='white', outline=(140, 140, 140), width=P(1))
            d.line([P(fx), P(y + 30), P(W - 24), P(y + 30)], fill=acc if k == 'field' else (140, 140, 140), width=P(2))
            vf = MONO(13) if str(it[2]).startswith('=') else f
            d.text((P(fx + 8), P(y + 8)), fit(d, str(it[2]), vf, P(W - 24 - fx - 36)), font=vf, fill=(20, 20, 20))
            if k == 'select':
                d.polygon([(P(W - 40), P(y + 14)), (P(W - 30), P(y + 14)), (P(W - 35), P(y + 20))], fill=(60, 60, 60))
        elif k == 'list':
            items, hi = it[1], it[2]
            d.rectangle([P(x), P(y), P(W - 24), P(y + len(items) * 24 + 8)], fill='white', outline=(170, 170, 170), width=P(1))
            for n, li in enumerate(items):
                yy = y + 4 + n * 24
                checked = None
                if isinstance(li, tuple):
                    li, checked = li
                if n == hi:
                    d.rectangle([P(x + 2), P(yy), P(W - 26), P(yy + 24)], fill=(204, 232, 255))
                tx = x + 8
                if checked is not None:
                    d.rectangle([P(tx), P(yy + 5), P(tx + 14), P(yy + 19)], fill=acc if checked else 'white', outline=acc if checked else (120, 120, 120), width=P(1))
                    if checked:
                        d.line([P(tx + 3), P(yy + 12), P(tx + 6), P(yy + 16), P(tx + 11), P(yy + 8)], fill='white', width=P(2))
                    tx += 22
                d.text((P(tx), P(yy + 3)), li, font=f, fill=(20, 20, 20))
        elif k == 'tabs':
            tabs, act = it[1], it[2]
            xx = x
            for n, t in enumerate(tabs):
                tw_ = tw(d, t, f) / S + 22
                if n == act:
                    d.rectangle([P(xx), P(y), P(xx + tw_), P(y + 30)], fill='white', outline=(170, 170, 170), width=P(1))
                d.text((P(xx + 11), P(y + 6)), t, font=f, fill=(20, 20, 20))
                xx += tw_
            d.line([P(x), P(y + 30), P(W - 24), P(y + 30)], fill=(170, 170, 170), width=P(1))
        elif k == 'buttons':
            btns, pri = it[1], it[2]
            xx = W - 24
            for n, b in reversed(list(enumerate(btns))):
                bw = max(84, tw(d, b, f) / S + 30)
                xx -= bw
                prim = n == pri
                d.rounded_rectangle([P(xx), P(y + 12), P(xx + bw), P(y + 42)], radius=P(4), fill=acc if prim else 'white', outline=acc if prim else (170, 170, 170), width=P(1))
                d.text((P(xx + bw / 2) - tw(d, b, f) / 2, P(y + 17)), b, font=f, fill='white' if prim else (20, 20, 20))
                xx -= 10
        elif k == 'sep':
            d.line([P(x), P(y + 7), P(W - 24), P(y + 7)], fill=(215, 215, 215), width=P(1))
        y += h
    return im


def settings(spec):
    """Windows 11 Settings-like page. spec: title ('Settings'), nav [..], nav_sel, crumb 'System  >  About',
    cards: list of ('row', label, value) ('toggle', label, sub, on) ('button', label, sub, btn) ('header', text) ('kv', [(k,v),..])"""
    W, H = spec.get('width', 960), spec.get('height', 560)
    im, d, y = win_frame(W, H, spec.get('title', 'Settings'), bar=(243, 243, 243))
    d.rectangle([0, P(y), P(W), P(H)], fill=(243, 243, 243))
    f = UI(13.5)
    # nav
    ny = y + 70
    d.ellipse([P(18), P(y + 14), P(54), P(y + 50)], fill=(180, 200, 220))
    d.text((P(64), P(y + 16)), spec.get('user', 'Alex'), font=UIBOLD(13.5), fill=(20, 20, 20))
    d.text((P(64), P(y + 34)), 'Local Account', font=UI(11.5), fill=(90, 90, 90))
    for n in spec.get('nav', ['System', 'Bluetooth & devices', 'Network & internet', 'Personalization', 'Apps', 'Accounts', 'Time & language', 'Gaming', 'Accessibility', 'Privacy & security', 'Windows Update']):
        if n == spec.get('nav_sel', 'System'):
            d.rounded_rectangle([P(12), P(ny - 4), P(250), P(ny + 28)], radius=P(5), fill=(234, 234, 234))
            d.rounded_rectangle([P(14), P(ny + 5), P(17), P(ny + 19)], radius=P(2), fill=(0, 95, 184))
        d.rounded_rectangle([P(28), P(ny + 3), P(44), P(ny + 19)], radius=P(3), fill=(120, 140, 170))
        d.text((P(54), P(ny + 1)), n, font=f, fill=(20, 20, 20))
        ny += 36
    # content
    cx = 280
    cy = y + 18
    crumb = spec.get('crumb', 'System  >  About')
    parts = crumb.split('>')
    xx = cx
    for i, p in enumerate(parts):
        p = p.strip()
        ff = font('segoeuisl.ttf', 26) if i < len(parts) - 1 else UIBOLD(26)
        d.text((P(xx), P(cy)), p, font=ff, fill=(110, 110, 110) if i < len(parts) - 1 else (20, 20, 20))
        xx += tw(d, p, ff) / S + 10
        if i < len(parts) - 1:
            d.text((P(xx), P(cy + 2)), '›', font=UI(26), fill=(110, 110, 110))
            xx += 22
    cy += 58
    for card in spec['cards']:
        k = card[0]
        if k == 'header':
            d.text((P(cx), P(cy)), card[1], font=UIBOLD(14), fill=(20, 20, 20))
            cy += 30
            continue
        if k == 'kv':
            h = 20 + 26 * len(card[1])
            d.rounded_rectangle([P(cx), P(cy), P(W - 24), P(cy + h)], radius=P(6), fill='white', outline=(229, 229, 229), width=P(1))
            yy = cy + 12
            for kk, vv in card[1]:
                d.text((P(cx + 20), P(yy)), kk, font=f, fill=(90, 90, 90))
                d.text((P(cx + 220), P(yy)), fit(d, vv, f, P(W - 24 - cx - 240)), font=f, fill=(20, 20, 20))
                yy += 26
            cy += h + 8
            continue
        h = 62
        d.rounded_rectangle([P(cx), P(cy), P(W - 24), P(cy + h)], radius=P(6), fill='white', outline=(229, 229, 229), width=P(1))
        d.rounded_rectangle([P(cx + 18), P(cy + 21), P(cx + 38), P(cy + 41)], radius=P(4), fill=(150, 165, 185))
        d.text((P(cx + 54), P(cy + 12 if len(card) > 3 and card[2] else 20)), card[1], font=f, fill=(20, 20, 20))
        if len(card) > 2 and card[2] and k != 'row':
            d.text((P(cx + 54), P(cy + 33)), fit(d, card[2], UI(11.5), P(W - cx - 260)), font=UI(11.5), fill=(100, 100, 100))
        if k == 'row':
            v = card[2]
            d.text((P(W - 48) - tw(d, v, f), P(cy + 20)), v, font=f, fill=(90, 90, 90))
        elif k == 'toggle':
            on = card[3]
            tx = W - 90
            d.rounded_rectangle([P(tx), P(cy + 20), P(tx + 40), P(cy + 40)], radius=P(10), fill=(0, 95, 184) if on else 'white', outline=(0, 95, 184) if on else (90, 90, 90), width=P(1))
            cxx = tx + (28 if on else 10)
            d.ellipse([P(cxx - 6), P(cy + 24), P(cxx + 6), P(cy + 36)], fill='white' if on else (90, 90, 90))
            d.text((P(tx - 34), P(cy + 20)), 'On' if on else 'Off', font=f, fill=(20, 20, 20))
        elif k == 'button':
            b = card[3]
            bw = tw(d, b, f) / S + 28
            d.rounded_rectangle([P(W - 48 - bw), P(cy + 15), P(W - 48), P(cy + 45)], radius=P(4), fill=(0, 95, 184), outline=(0, 95, 184))
            d.text((P(W - 48 - bw + 14), P(cy + 20)), b, font=f, fill='white')
        cy += h + 6
    return im


def table_window(spec):
    """Generic app window with optional left rail and a data table (Task Manager, consoles).
    spec: title, width, rail [..], rail_sel, heading, cols [(name,width,align)], rows [[..]], hi (row idx), url (browser)"""
    W = spec.get('width', 900)
    rows = spec['rows']
    rh = 28
    top_extra = 40 if spec.get('url') else 0
    H = 34 + top_extra + 56 + 30 + rh * len(rows) + 20
    im, d, y = win_frame(W, H, spec['title'], bar=spec.get('bar', (243, 243, 243)))
    f = UI(13)
    if spec.get('url'):
        d.rectangle([0, P(y), P(W), P(y + top_extra)], fill=(243, 243, 243))
        d.rounded_rectangle([P(90), P(y + 7), P(W - 90), P(y + 33)], radius=P(13), fill='white', outline=(220, 220, 220), width=P(1))
        d.text((P(110), P(y + 10)), spec['url'], font=UI(12.5), fill=(60, 60, 60))
        for i in range(3):
            d.ellipse([P(16 + i * 22), P(y + 14), P(28 + i * 22), P(y + 26)], fill=(200, 200, 200))
        y += top_extra
    d.rectangle([0, P(y), P(W), P(H)], fill=spec.get('bg', (250, 250, 250)))
    x0 = 0
    if spec.get('rail'):
        x0 = 190
        d.rectangle([0, P(y), P(x0), P(H)], fill=spec.get('rail_bg', (243, 243, 243)))
        ry = y + 16
        for r in spec['rail']:
            if r == spec.get('rail_sel'):
                d.rounded_rectangle([P(8), P(ry - 4), P(x0 - 8), P(ry + 26)], radius=P(4), fill=(225, 225, 225))
                d.rounded_rectangle([P(10), P(ry + 4), P(13), P(ry + 18)], radius=P(2), fill=spec.get('accent', (0, 95, 184)))
            d.rounded_rectangle([P(22), P(ry + 3), P(36), P(ry + 17)], radius=P(3), fill=(150, 160, 175))
            d.text((P(46), P(ry)), r, font=f, fill=(20, 20, 20))
            ry += 36
    cx = x0 + 20
    d.text((P(cx), P(y + 14)), spec.get('heading', ''), font=UIBOLD(18), fill=(20, 20, 20))
    if spec.get('sub'):
        d.text((P(W - 24) - tw(d, spec['sub'], UI(12)), P(y + 20)), spec['sub'], font=UI(12), fill=(100, 100, 100))
    y += 56
    xs = [cx]
    for c in spec['cols']:
        xs.append(xs[-1] + c[1])
    d.line([P(cx), P(y + 29), P(W - 16), P(y + 29)], fill=(220, 220, 220), width=P(1))
    for i, c in enumerate(spec['cols']):
        name, w, al = c
        ff = UIB(12)
        if al == 'r':
            d.text((P(xs[i + 1] - 10) - tw(d, name, ff), P(y + 6)), name, font=ff, fill=(70, 70, 70))
        else:
            d.text((P(xs[i] + 8), P(y + 6)), name, font=ff, fill=(70, 70, 70))
    y += 30
    heat = spec.get('heat', {})
    for r, row in enumerate(rows):
        if r == spec.get('hi'):
            d.rectangle([P(cx), P(y), P(W - 16), P(y + rh)], fill=(204, 228, 247))
        for i, c in enumerate(spec['cols']):
            if i >= len(row):
                continue
            v = str(row[i])
            if (r, i) in heat:
                d.rectangle([P(xs[i]), P(y), P(xs[i + 1]), P(y + rh)], fill=heat[(r, i)])
            vv = fit(d, v, f, P(c[1] - 16))
            if c[2] == 'r':
                d.text((P(xs[i + 1] - 10) - tw(d, vv, f), P(y + 5)), vv, font=f, fill=(20, 20, 20))
            else:
                d.text((P(xs[i] + 8), P(y + 5)), vv, font=f, fill=(20, 20, 20))
        d.line([P(cx), P(y + rh), P(W - 16), P(y + rh)], fill=(236, 236, 236), width=P(1))
        y += rh
    return im


def keys(spec):
    """Keyboard keycaps. spec: combos [ (['Option','Shift','-'], 'em dash  —') , ...], title"""
    combos = spec['combos']
    W = spec.get('width', 900)
    H = 60 + 110 * len(combos)
    im = Image.new('RGB', (P(W), P(H)), (246, 244, 240))
    d = ImageDraw.Draw(im)
    if spec.get('title'):
        d.text((P(30), P(18)), spec['title'], font=UIBOLD(16), fill=(40, 40, 40))
    y = 56 if spec.get('title') else 24
    for ks, result in combos:
        x = 30
        for n, k in enumerate(ks):
            f = UIB(20)
            kw = max(64, tw(d, k, f) / S + 36)
            d.rounded_rectangle([P(x), P(y + 6), P(x + kw), P(y + 72)], radius=P(10), fill=(200, 196, 190))
            d.rounded_rectangle([P(x), P(y), P(x + kw), P(y + 64)], radius=P(10), fill='white', outline=(205, 200, 194), width=P(1))
            d.text((P(x + kw / 2) - tw(d, k, f) / 2, P(y + 18)), k, font=f, fill=(30, 30, 30))
            x += kw
            if n < len(ks) - 1:
                d.text((P(x + 12), P(y + 14)), '+', font=UI(26), fill=(120, 120, 120))
                x += 44
        d.text((P(x + 22), P(y + 14)), '→', font=UI(26), fill=(120, 120, 120))
        x += 66
        d.text((P(x), P(y + 10)), result, font=font('georgia.ttf', 30), fill=(20, 20, 20))
        y += 110
    return im


def code(spec):
    """Editor window. spec: title, lang, lines [str], hl (set of line idx), width"""
    W = spec.get('width', 860)
    lines = spec['lines']
    lh = 21
    H = 34 + 30 + lh * len(lines) + 24
    im, d, y = win_frame(W, H, spec.get('title', 'editor'), bar=(243, 243, 243))
    d.rectangle([0, P(y), P(W), P(y + 30)], fill=(236, 236, 236))
    tname = spec.get('file', 'file')
    d.rectangle([P(0), P(y), P(tw(d, tname, UI(12.5)) / S + 34), P(y + 30)], fill='white')
    d.text((P(16), P(y + 6)), tname, font=UI(12.5), fill=(40, 40, 40))
    y += 30
    d.rectangle([0, P(y), P(W), P(H)], fill='white')
    f = MONO(13.5)
    y += 12
    import re
    for n, ln in enumerate(lines):
        if n in spec.get('hl', set()):
            d.rectangle([0, P(y - 2), P(W), P(y + lh - 2)], fill=(255, 248, 205))
        d.text((P(14), P(y)), str(n + 1).rjust(3), font=f, fill=(170, 170, 170))
        x = 56
        for tok in re.findall(r'"[^"]*"|\'[^\']*\'|#.*$|//.*$|\s+|[A-Za-z_][\w.\-]*|\d+|.', ln):
            col = (36, 41, 47)
            if tok.startswith(('"', "'")):
                col = (10, 120, 60) if ':' not in ln.split(tok)[1][:2] else (5, 80, 174)
            elif tok.startswith(('#', '//')) or (spec.get('lang') == 'vba' and tok.startswith("'")):
                col = (110, 119, 129)
            elif tok in spec.get('kw', {'Sub', 'End', 'Dim', 'As', 'For', 'Each', 'In', 'Next', 'If', 'Then', 'Set', 'resource', 'true', 'false', 'True', 'False', 'function', 'let', 'const', 'return'}):
                col = (207, 34, 46)
            elif tok.isdigit():
                col = (5, 80, 174)
            d.text((P(x), P(y)), tok, font=f, fill=col)
            x += tw(d, tok, f) / S
        y += lh
    return im


def chat(spec):
    """Simple AI chat window. spec: title, msgs [('user'|'ai', text)], width"""
    W = spec.get('width', 820)
    tmp = ImageDraw.Draw(Image.new('RGB', (10, 10)))
    f = UI(14)
    blocks = []
    for who, t in spec['msgs']:
        maxw = P(W * 0.62) if who == 'user' else P(W - 110)
        ls = []
        for para in t.split('\n'):
            ls += wrap(tmp, para, f, maxw) or ['']
        blocks.append((who, ls))
    H = 34 + 20 + sum(len(ls) * 22 + 34 for _, ls in blocks) + 70
    im, d, y = win_frame(W, H, spec.get('title', 'AI assistant'), bar=(247, 247, 248))
    d.rectangle([0, P(y), P(W), P(H)], fill='white')
    y += 20
    for who, ls in blocks:
        h = len(ls) * 22 + 16
        if who == 'user':
            bw = max(tw(d, l, f) for l in ls) / S + 32
            d.rounded_rectangle([P(W - 30 - bw), P(y), P(W - 30), P(y + h)], radius=P(16), fill=(240, 240, 240))
            for k, l in enumerate(ls):
                d.text((P(W - 30 - bw + 16), P(y + 8 + k * 22)), l, font=f, fill=(20, 20, 20))
        else:
            d.ellipse([P(26), P(y + 2), P(50), P(y + 26)], fill=(28, 25, 23))
            for k, l in enumerate(ls):
                d.text((P(64), P(y + 4 + k * 22)), l, font=f, fill=(30, 30, 30))
        y += h + 18
    d.rounded_rectangle([P(30), P(H - 56), P(W - 30), P(H - 16)], radius=P(20), fill='white', outline=(210, 210, 210), width=P(1))
    d.text((P(52), P(H - 46)), 'Message', font=f, fill=(150, 150, 150))
    return im


def diagram(spec):
    """Stacked boxes with arrows. spec: title, layers [(label, sub, color)], direction 'down'|'loop', width"""
    W = spec.get('width', 860)
    layers = spec['layers']
    bh, gap = 58, 26
    H = 60 + len(layers) * (bh + gap)
    im = Image.new('RGB', (P(W), P(H)), (246, 244, 240))
    d = ImageDraw.Draw(im)
    d.text((P(30), P(18)), spec.get('title', ''), font=UIBOLD(16), fill=(40, 40, 40))
    y = 56
    for i, (lab, sub, col) in enumerate(layers):
        x1, x2 = 60, W - 60
        d.rounded_rectangle([P(x1), P(y), P(x2), P(y + bh)], radius=P(8), fill='white', outline=col, width=P(2))
        d.rectangle([P(x1), P(y + 2), P(x1 + 8), P(y + bh - 2)], fill=col)
        d.text((P(x1 + 24), P(y + 8)), lab, font=UIBOLD(15), fill=(30, 30, 30))
        d.text((P(x1 + 24), P(y + 31)), sub, font=MONO(12.5), fill=(90, 90, 90))
        if i < len(layers) - 1:
            cx = W / 2
            d.line([P(cx), P(y + bh + 3), P(cx), P(y + bh + gap - 4)], fill=(120, 120, 120), width=P(2))
            d.polygon([(P(cx - 6), P(y + bh + gap - 10)), (P(cx + 6), P(y + bh + gap - 10)), (P(cx), P(y + bh + gap - 3))], fill=(120, 120, 120))
        y += bh + gap
    if spec.get('loop'):
        d.line([P(W - 40), P(56 + (len(layers) - 1) * (bh + gap) + bh / 2), P(W - 24), P(56 + (len(layers) - 1) * (bh + gap) + bh / 2)], fill=(180, 68, 26), width=P(2))
        d.line([P(W - 24), P(56 + bh / 2), P(W - 24), P(56 + (len(layers) - 1) * (bh + gap) + bh / 2)], fill=(180, 68, 26), width=P(2))
        d.line([P(W - 24), P(56 + bh / 2), P(W - 56), P(56 + bh / 2)], fill=(180, 68, 26), width=P(2))
        d.polygon([(P(W - 60), P(56 + bh / 2 - 6)), (P(W - 60), P(56 + bh / 2 + 6)), (P(W - 68), P(56 + bh / 2))], fill=(180, 68, 26))
    return im


RENDER = {'sheet': sheet, 'terminal': terminal, 'dialog': dialog, 'settings': settings, 'table': table_window,
          'keys': keys, 'code': code, 'chat': chat, 'diagram': diagram}

BACKDROP = {'data-excel-automation': ((231, 239, 232), (214, 228, 217)), 'cloud-infrastructure': ((229, 235, 244), (212, 223, 238)),
            'ai-developer-tools': ((238, 233, 245), (224, 216, 238)), 'os-systems': ((245, 236, 228), (236, 222, 209))}


def shadowed(win):
    """Add a soft shadow around a window image (sizes in real px)."""
    pad = P(28)
    base = Image.new('RGBA', (win.width + 2 * pad, win.height + 2 * pad), (0, 0, 0, 0))
    sh = Image.new('RGBA', base.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([pad, pad + P(8), pad + win.width, pad + win.height + P(8)], radius=P(10), fill=(40, 30, 20, 70))
    sh = sh.filter(ImageFilter.GaussianBlur(P(14)))
    base = Image.alpha_composite(base, sh)
    mask = Image.new('L', win.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, win.width - 1, win.height - 1], radius=P(8), fill=255)
    base.paste(win, (pad, pad), mask)
    return base


def render(spec, cat, mode, out):
    win = RENDER[spec['type']](spec)
    if mode == 'cover':
        Wc, Hc = 1200, 630
        c1, c2 = BACKDROP[cat]
        bg = Image.new('RGB', (P(Wc), P(Hc)), c1)
        d = ImageDraw.Draw(bg)
        for i in range(0, P(Hc), P(2)):
            t = i / P(Hc)
            d.line([0, i, P(Wc), i], fill=tuple(int(c1[k] * (1 - t) + c2[k] * t) for k in range(3)), width=P(2))
        sw = shadowed(win)
        maxw, maxh = P(Wc - 90), P(Hc - 70)
        sc = min(maxw / sw.width, maxh / sw.height, 2.2)
        sw = sw.resize((int(sw.width * sc), int(sw.height * sc)), Image.LANCZOS)
        ox = (bg.width - sw.width) // 2
        oy = (bg.height - sw.height) // 2 + P(spec.get('cover_dy', 0))
        if spec.get('cover_crop') == 'top' and sw.height > bg.height - P(40):
            oy = P(40)
        bg.paste(sw, (ox, oy), sw)
        bg = bg.resize((Wc, Hc), Image.LANCZOS)
        bg.save(out, optimize=True)
        return bg.size
    img = win.resize((win.width // S * 1, win.height // S * 1), Image.LANCZOS) if False else win
    # inline: keep 2x for crispness but cap width 1600
    if img.width > 1720:
        sc = 1720 / img.width
        img = img.resize((int(img.width * sc), int(img.height * sc)), Image.LANCZOS)
    img.save(out, optimize=True)
    return img.size
