"""Builds the two font files of the app from the official Google Fonts sources (both SIL OFL 1.1).

    pip install fonttools brotli
    python3 tools/font/build.py Grandstander[wght].ttf Nunito[wght].ttf public/fonts

Sources: github.com/google/fonts, ofl/grandstander and ofl/nunito.
One file per font, every Vietnamese letter inside, so a word never mixes two files and text painted in
canvas and 3D has all its letters as soon as the file is there.
"""
import io
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset

CHARS = [*range(0x20, 0x7F), *range(0xA0, 0x180), 0x18F, 0x192, 0x1A0, 0x1A1, 0x1AF, 0x1B0, *range(0x2C6, 0x2DE),
         0x300, 0x301, 0x302, 0x303, 0x306, 0x309, 0x31B, 0x323, *range(0x1EA0, 0x1EFA), *range(0x2010, 0x2045),
         0x20AB, 0x20AC, 0x2122, 0x2212, 0x2215, 0x2260, 0x2264, 0x2265]


def save(font, out, ascent, descent, size=1.0):
    """ascent/descent: the line box, as a share of the font size. size: draws the letters that much larger."""
    b = io.BytesIO()
    font.save(b)
    font = TTFont(b)
    if size != 1:
        upem = font['head'].unitsPerEm
        scale_upem(font, round(upem * size))
        font['head'].unitsPerEm = upem
    o = subset.Options()
    o.flavor = 'woff2'
    o.layout_features = ['ccmp', 'locl', 'mark', 'mkmk', 'kern', 'liga', 'rlig', 'calt']
    o.name_IDs = ['*']
    s = subset.Subsetter(o)
    s.populate(unicodes=CHARS)
    s.subset(font)
    u = font['head'].unitsPerEm
    a, d = round(ascent * u), round(descent * u)
    h, os2 = font['hhea'], font['OS/2']
    h.ascent = os2.sTypoAscender = os2.usWinAscent = a
    h.descent = os2.sTypoDescender = -d
    os2.usWinDescent = d
    h.lineGap = os2.sTypoLineGap = 0
    font.flavor = 'woff2'
    font.save(out)


gs, nu, out = sys.argv[1:4]
# Grandstander is drawn 5% larger, so capitals and digits are as tall as in the font the app was laid out for (Paytone One).
# Its own line box (0.73 + 0.27) is lower than its stacked accents and leaves the letters above the middle of a button;
# this one holds the accents of small letters, centres the text, and is as tall as the box of the font before it.
save(instantiateVariableFont(TTFont(gs), {'wght': 800}), f'{out}/grandstander-800.woff2', 1.09, .32, 1.05)
# Nunito is drawn small and thin next to the font the app was laid out for (Be Vietnam Pro): 5% larger, and the
# weights the pages ask for (400 to 800) get Nunito's 500 to 840, which have the same stroke width.
f = instantiateVariableFont(TTFont(nu), {'wght': (500, 840)})
axis = f['fvar'].axes[0]
axis.minValue, axis.defaultValue, axis.maxValue = 400, 400, 800
f['fvar'].instances = []
if 'STAT' in f:
    del f['STAT']
save(f, f'{out}/nunito-400-800.woff2', 1.05, .32, 1.05)
