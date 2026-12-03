# NutriDry Naturals — real photography upgrade (3 Dec 2026)

## 1. Replaced illustrations (inventory)
Before this change every non-pack image on the site was a generated SVG drawn by `src/components/store/ProductArt.tsx`:
| Where | Old illustration | Now |
|---|---|---|
| Homepage hero | `HeroArt` — six drawn bowls of cartoon produce + two drawn leaves | Photo: dried fruits & nuts on rustic wood (`home/hero`) |
| Homepage "Shop by Category" (12 tiles) | `ProductArt` circles of drawn pieces | 12 category photos (`categories/<slug>/tile`) |
| Category pages (12 banners) | `BannerArt` — three drawn bowls | 12 different 16:9 photos (`categories/<slug>/banner`) |
| All-categories page (12 thumbnails) | `ProductArt` | Category tile photos |
| Product cards & product pages (47 products without a pack photo) | `ProductArt` — drawn pouch + tray of cartoon pieces, "Photo coming soon" | Real photography (first available of main / texture / ingredient / usage) |
| Product galleries (all products) | single image | Brand pack photo (30 products) + up to 4 photos: main, texture close-up, fresh ingredient, serving/usage |
| Homepage "Why NutriDry" benefits panel | no image | Photo: hands grinding dried herbs in a mortar (`home/why`) |
| About page | text only | 16:9 banner (sun-drying harvest) + 5 photos: fresh ingredients, sourcing, preparation, solar drying, natural ingredients |
| Admin product list / form fallback | drawn pouch | neutral cream panel with brand leaf (no food drawing) |

`ProductArt` now renders only a neutral cream panel with the brand leaf ("Photo coming soon"), shown solely for items with no photo at all.
Kept unchanged: the 30 brand pack photos in `public/products/`, the logo and favicon, UI icons (lucide), the Google sign-in mark.

Sections the brief mentions that the site does not have, so nothing was added: Recipes, Manufacturing, Promotional banners.
The About page now covers sourcing / preparation / solar drying photography instead.

## 2–4. New photographs, sources and licences
See [IMAGE-REGISTER.md](IMAGE-REGISTER.md): filename, source URL, creator, platform, licence and download date for every photo.
Raw per-helper logs: `register-*.jsonl`. All are Pexels (Pexels License) or Unsplash free-licence (Unsplash License) — free for
commercial use, no attribution required. No Unsplash+, no iStock/sponsored results, no Google Images. Pixabay was searched but
its public downloads are below the 1200 px minimum, so none were used.

Files: `public/assets/images/{home,categories,about,products}/…`, WebP (quality 80), each with a half-size `-600` (or similar) variant
served through `srcset`/`sizes`. Product images 1:1, banners 16:9, hero 5:4 (kept to match the existing two-column hero layout),
editorial/About 4:5. Every `<img>` has width/height (no layout shift), descriptive alt text, and lazy loading below the fold.

To add photos later: `python3 scripts/photos/fetch_photo.py …` (see its header) then `node scripts/photos/build-manifest.mjs`.

## 5. AI-generated fallback images
None. No image-generation tool was available in this session, so no images were generated. Slots without a genuine photo were left
empty rather than filled with a loosely related or generated picture.

## 6. Where no suitable real photo was found
Products with **no photo at all** (show the neutral placeholder): **Kokum Powder** (searches return mangosteen, a different fruit),
**Ven Pongal Mix** (only Pongal-festival sweet pongal photos exist).

Per-product coverage (pack = existing brand pack photo):
| Product | Pack | Photos added | No suitable photo |
|---|---|---|---|
| Dried Mango Slices | yes | texture, ingredient, usage | — |
| Banana Chips | yes | texture, ingredient, usage | — |
| Dried Pineapple Rings | yes | texture, ingredient, usage | — |
| Dried Papaya Cubes | yes | texture, ingredient, usage | — |
| Dried Jackfruit Chips | yes | ingredient, usage | texture |
| Dried Guava Slices | yes | ingredient | texture, usage |
| Dried Chikoo Slices | yes | ingredient | texture, usage |
| Dried Dragon Fruit | yes | ingredient | texture, usage |
| Dried Apple Rings | yes | texture, ingredient, usage | — |
| Dried Amla Candy-free Pieces | yes | ingredient | texture, usage |
| Dried Okra Slices | yes | ingredient, usage | texture |
| Sun-Dried Tomatoes | yes | texture, ingredient, usage | — |
| Dried Onion Flakes | yes | ingredient | texture, usage |
| Dried Garlic Flakes | yes | ingredient | texture, usage |
| Dried Carrot Cubes | yes | ingredient, usage | texture |
| Dried Beetroot Chips | yes | ingredient, usage | texture |
| Dried Spinach Leaves | yes | texture, ingredient, usage | — |
| Dried Pumpkin Cubes | yes | texture, ingredient, usage | — |
| Dried Capsicum Strips | yes | texture, ingredient, usage | — |
| Dried Drumstick Pieces | yes | ingredient, usage | texture |
| Dried Shiitake Mushrooms | yes | texture, ingredient, usage | — |
| Dried Oyster Mushrooms | yes | texture, ingredient, usage | — |
| Dried Button Mushroom Slices | yes | ingredient, usage | texture |
| Dried Milky Mushrooms | yes | none | texture, ingredient, usage |
| Mushroom Powder | yes | ingredient | texture, usage |
| Moringa Leaf Powder | yes | texture, ingredient, usage | — |
| Dried Curry Leaves | yes | ingredient, usage | texture |
| Dried Mint Leaves | yes | ingredient, usage | texture |
| Dried Tulsi Leaves | yes | ingredient, usage | texture |
| Lemongrass Cut | yes | ingredient, usage | texture |
| Dried Coriander Leaves | — | ingredient, usage | main, texture |
| Kasuri Methi | — | ingredient | main, texture, usage |
| Hibiscus Flower Tea | — | main, texture, ingredient, usage | — |
| Butterfly Pea Flowers | — | main, ingredient, usage | texture |
| Rose Petals | — | main, ingredient, usage | texture |
| Chamomile Flowers | — | main, texture, ingredient, usage | — |
| Jasmine Flowers | — | main, ingredient, usage | texture |
| Chrysanthemum Flowers | — | ingredient, usage | main, texture |
| Calendula Petals | — | main, texture, ingredient, usage | — |
| Ginger Powder | — | main, ingredient, usage | texture |
| Turmeric Powder | — | main, texture, ingredient, usage | — |
| Chilli Flakes | — | main, texture, ingredient, usage | — |
| Lemon Powder | — | ingredient | main, texture, usage |
| Garlic Powder | — | ingredient | main, texture, usage |
| Tomato Powder | — | ingredient, usage | main, texture |
| Kokum Powder | — | none | main, texture, ingredient, usage |
| Amchur Powder | — | ingredient | main, texture, usage |
| Sundakkai Vathal | — | ingredient | main, texture, usage |
| Manathakkali Vathal | — | ingredient | main, texture, usage |
| Mor Milagai | — | ingredient | main, texture, usage |
| Dried Brinjal Vathal | — | ingredient | main, texture, usage |
| Banana Flower Vathal | — | ingredient | main, texture, usage |
| Dried Neem Flowers | — | ingredient | main, texture, usage |
| Pumpkin Seeds | — | main, texture, ingredient, usage | — |
| Watermelon Seeds | — | ingredient | main, texture, usage |
| Sunflower Seeds | — | main, texture, ingredient, usage | — |
| Flax Seeds | — | main, texture, ingredient, usage | — |
| Chia Seeds | — | main, texture, usage | ingredient |
| Sesame Seeds | — | main, texture, usage | ingredient |
| Makhana | — | main, texture, usage | ingredient |
| Roasted Chana | — | main, texture, ingredient | usage |
| Mixed Vegetable Soup Mix | — | main, usage | texture, ingredient |
| Ven Pongal Mix | — | none | main, texture, ingredient, usage |
| Vegetable Upma Mix | — | main | texture, ingredient, usage |
| Millet Dosa Mix | — | main, texture, ingredient, usage | — |
| Moong Dal Khichdi Mix | — | main, ingredient, usage | texture |
| Vegetable Rice Mix | — | main, texture, ingredient, usage | — |
| Dried Sweet Potato Chews (Dog Treat) | — | ingredient, usage | main, texture |
| Dried Pumpkin Bites (Pet Treat) | — | main, ingredient, usage | texture |
| Dried Carrot Sticks (Small Pet Treat) | — | ingredient, usage | main, texture |
| Dried Eucalyptus Bunch | — | main, texture, usage | ingredient |
| Pampas Grass Stems | — | main, texture, ingredient, usage | — |
| Botanical Potpourri | — | main, texture, ingredient, usage | — |
| Decorative Dried Orange Slices | — | main, texture, usage | ingredient |
| Fruit Snack Sampler Box | — | main, texture | ingredient, usage |
| South Indian Vathal Combo | — | texture, ingredient, usage | main |
| Herbal Tea Gift Box | — | main, texture, ingredient, usage | — |
Notes: where a product has no "main" photo, its first gallery image (and its card) is the fresh-ingredient or usage photo —
e.g. the six vathal products show the fresh turkey berry, nightshade, chillies, brinjal, banana flower and neem.
Site-level slots: all 35 filled. Loose matches worth a second look: About "sourcing" (not identifiably Indian — clearly Indian farm
photos had faces as the subject), About banner (hillside village, not specifically Indian), Pet Products tile (coloured dog biscuits).
`kasuri-methi/ingredient` is 1080 px (source panorama). One pick ("mushroom-powder/texture") was removed after review — it was soil.

## 7. Testing
Local production build (`next build` + `next start`): all 94 storefront pages (home, shop, categories, about, search, 12 category
pages, 77 product pages) return 200; all 261 distinct image URLs return 200; no horizontal scroll at 375 px; desktop and mobile
checked visually for home (hero, category tiles, Why panel), a product page and gallery, and About. Cart/checkout/admin remain
disabled by the demo middleware exactly as before.
