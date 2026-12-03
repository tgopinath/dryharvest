#!/usr/bin/env python3
"""Download one licensed stock photo, crop it to an aspect ratio, save WebP sizes, log it in the register.

usage: fetch_photo.py --src <image CDN url> --page <photo page url> --creator <name> --platform Pexels|Unsplash|Pixabay
                      --out public/assets/images/products/<slug>/<role> --aspect 1:1 --widths 1200,600
                      --alt "<alt text>" --slot <slug or section> --role <main|texture|ingredient|usage|...>
                      --reg <register.jsonl> [--focus-y 0.5] [--focus-x 0.5]
Writes <out>.webp (largest width) and <out>-<w>.webp for each smaller width.
"""
import argparse, datetime, io, json, os, subprocess, sys
from PIL import Image, ImageOps

LICENSES = {
    'Pexels': 'Pexels License (free for commercial use, no attribution required) — https://www.pexels.com/license/',
    'Unsplash': 'Unsplash License (free for commercial use, no attribution required) — https://unsplash.com/license',
    'Pixabay': 'Pixabay Content License (free for commercial use) — https://pixabay.com/service/license-summary/',
    'Shopify Burst': 'Burst free-to-use license — https://burst.shopify.com/licenses',
}

def main():
    ap = argparse.ArgumentParser()
    for k in ['src', 'page', 'creator', 'platform', 'out', 'alt', 'slot', 'role', 'reg']:
        ap.add_argument('--' + k, required=True)
    ap.add_argument('--aspect', default='1:1')
    ap.add_argument('--widths', default='1200,600')
    ap.add_argument('--focus-x', type=float, default=0.5)
    ap.add_argument('--focus-y', type=float, default=0.5)
    a = ap.parse_args()
    if a.platform not in LICENSES:
        sys.exit('unknown platform')
    src = a.src
    if 'images.pexels.com' in src:
        src = src.split('?')[0] + '?auto=compress&cs=tinysrgb&w=2400'
    elif 'images.unsplash.com' in src:
        if 'plus.unsplash.com' in src or 'premium_photo' in src:
            sys.exit('Unsplash+ (paid) image — not allowed')
        src = src.split('?')[0] + '?w=2400&q=85&fm=jpg'
    data = subprocess.run(['curl', '-sfL', '--max-time', '90', '-A', 'Mozilla/5.0', src], check=True, capture_output=True).stdout
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(data))).convert('RGB')
    aw, ah = (float(x) for x in a.aspect.split(':'))
    W, H = im.size
    target = aw / ah
    if W / H > target:
        nw = int(H * target); x0 = int(max(0, min(W - nw, a.focus_x * W - nw / 2)))
        im = im.crop((x0, 0, x0 + nw, H))
    else:
        nh = int(W / target); y0 = int(max(0, min(H - nh, a.focus_y * H - nh / 2)))
        im = im.crop((0, y0, W, y0 + nh))
    widths = sorted({int(w) for w in a.widths.split(',')}, reverse=True)
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    files = []
    for i, w in enumerate(widths):
        w = min(w, im.size[0])
        r = im.resize((w, round(w / target)), Image.LANCZOS)
        path = a.out + ('.webp' if i == 0 else f'-{widths[i]}.webp')
        r.save(path, 'WEBP', quality=80, method=6)
        files.append(path)
    row = {
        'file': files[0].split('public', 1)[-1], 'variants': [f.split('public', 1)[-1] for f in files[1:]],
        'slot': a.slot, 'role': a.role, 'alt': a.alt, 'source_url': a.page, 'image_url': a.src.split('?')[0],
        'creator': a.creator, 'platform': a.platform, 'license': LICENSES[a.platform],
        'downloaded': datetime.date.today().isoformat(), 'original_size': f'{W}x{H}', 'aspect': a.aspect,
    }
    with open(a.reg, 'a') as f:
        f.write(json.dumps(row) + '\n')
    print('ok', files[0], f'{W}x{H}')

if __name__ == '__main__':
    main()
