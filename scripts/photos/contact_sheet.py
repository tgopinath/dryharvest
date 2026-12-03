#!/usr/bin/env python3
"""Build a labelled contact sheet so candidate photos can be checked by eye before choosing.

usage: contact_sheet.py <out.jpg> <label>=<image url> [<label>=<image url> ...]
Tiles are 300px squares, 5 per row, label drawn under each.
"""
import io, subprocess, sys
from PIL import Image, ImageDraw

def thumb(url):
    if 'images.pexels.com' in url:
        url = url.split('?')[0] + '?auto=compress&cs=tinysrgb&w=500'
    elif 'images.unsplash.com' in url:
        url = url.split('?')[0] + '?w=500&q=70&fm=jpg'
    data = subprocess.run(['curl', '-sfL', '--max-time', '60', '-A', 'Mozilla/5.0', url], check=True, capture_output=True).stdout
    im = Image.open(io.BytesIO(data)).convert('RGB')
    w, h = im.size; s = min(w, h)
    return im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s)).resize((300, 300))

def main():
    out, items = sys.argv[1], [a.split('=', 1) for a in sys.argv[2:]]
    cols = 5; rows = (len(items) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * 310, rows * 340), 'white')
    d = ImageDraw.Draw(sheet)
    for i, (label, url) in enumerate(items):
        x, y = (i % cols) * 310 + 5, (i // cols) * 340 + 5
        try:
            sheet.paste(thumb(url), (x, y))
        except Exception as e:
            d.text((x + 10, y + 140), f'ERR {e}'[:40], fill='red')
        d.text((x, y + 305), label[:48], fill='black')
    sheet.save(out, quality=80)
    print(out)

if __name__ == '__main__':
    main()
