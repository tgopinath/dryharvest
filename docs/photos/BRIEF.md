# NutriDry Naturals photo sourcing brief (shared by all helpers)

Project: ~/Documents/nutridry-naturals (Next.js store for dried foods, brand NutriDry Naturals).
Goal: real, licensed food photography replacing drawn SVG placeholders.

## Sources (only these)
- Pexels (https://www.pexels.com/search/<query>/) — preferred, descriptive alt text.
- Unsplash (https://unsplash.com/s/photos/<query>?license=free) — ONLY free-license photos. Never Unsplash+ (plus.unsplash.com / premium_photo URLs).
- Pixabay (https://pixabay.com/images/search/<query>/) — photos only, not illustrations/vectors.
- Never Pexels "iStock"/sponsored results, never Google Images.
Command-line curl/API search of these sites is blocked; search them in the in-app browser (mcp__Claude_Browser__* tools).
Create your OWN tab first with mcp__Claude_Browser__tabs_create and pass that tabId to every navigate / javascript_tool call
(other helpers share the browser). Use mcp__Claude_Browser__browser_batch to run several navigate+extract pairs per call.

Pexels extractor (run with javascript_tool after navigating to a Pexels search page; prints id|creator|exact image src|alt):
```
'Q:'+location.search+'\n'+[...document.querySelectorAll('article')].map(a=>{const l=a.querySelector('a[href*="/photo/"]');const d=a.querySelector('a[href*="dl=pexels-"]');const i=a.querySelector('img[src*="images.pexels.com/photos"]');if(!l||!i)return null;const id=(l.getAttribute('href').match(/-(\d+)\/?$/)||[])[1];const u=((d?.getAttribute('href')||'').match(/dl=pexels-(.+)-\d+\.jpg/)||[])[1];return id+'|'+u+'|'+i.src.split('?')[0]+'|'+i.alt.replace(/^Free /,'').replace(/ Stock Photo$/,'').slice(0,80)}).filter(Boolean).slice(0,10).join('\n')
```
The creator field is the Pexels username slug from the download filename. Photo page URL = https://www.pexels.com/photo/<id>/.
IMPORTANT: download using the exact image src printed (base path differs between photos).
For Unsplash, extract figure a[href^="/photos/"] + its img src (images.unsplash.com/photo-...) + alt, and the creator from the figure's a[href^="/@"].

## Check by eye before choosing
python3 scripts/photos/contact_sheet.py <scratch>/sheet-<x>.jpg "<label>=<img src>" ... (up to ~15 tiles), then Read the jpg.
Reject: illustrations, 3D renders, AI-looking images, watermarks, visible text/logos/brand packaging, heavy oversaturation,
cluttered or unrelated scenes, people's faces as the subject, low resolution (< 1200px on the short side).
Prefer: natural light, warm neutral / ivory / wood / linen backgrounds, soft shadows, clean editorial composition.

## Save
python3 scripts/photos/fetch_photo.py --src "<img src>" --page "https://www.pexels.com/photo/<id>/" --creator "<creator>" \
  --platform Pexels --out public/assets/images/<path>/<role> --aspect 1:1 --widths 1200,600 \
  --alt "<specific descriptive alt text>" --slot <slug> --role <role> --reg docs/photos/register-<your group>.jsonl [--focus-y 0.4]
(run from the project root; --platform Unsplash / Pixabay with their photo page URL for those.)
Use --focus-x/--focus-y to keep the subject in frame when cropping; re-check a cropped result if unsure.

## Rules
- Never reuse a photo across products/slots: before saving, grep -h image_url docs/photos/register-*.jsonl for that image (other helpers write there too).
- If no photo genuinely matches a slot, SKIP it and list it as "no suitable photo" — never fill with a loosely related image.
- Don't edit any source code, seed data or other helpers' files. Only write under public/assets/images/ and your own register file.
