---
name: arabic-social-design
description: Designs professional social-media and lifestyle graphics in Arabic (RTL) and delivers finished PNGs at exact platform sizes — Instagram/Facebook posts, carousels, stories, WhatsApp status, reel/TikTok covers, X/LinkedIn images, offers, product posts, quotes, tips, occasion greetings (Ramadan, Eid, national day), menus, announcements. Bundled Arabic fonts, icons, style recipes, templates and an Arabic-aware render + QA script. Use whenever the user asks for a تصميم, بوست, ستوري, كاروسيل, حالة واتساب, إعلان صورة, تصميم منتج, عرض/خصم, تصاميم سوشيال ميديا, تصاميم لايف ستايل, "صمم لي", "سو لي تصميم", or any static social graphic in Arabic or English — even if the skill isn't named. Not for video reels or animated ads.
---

# Arabic Social & Lifestyle Design

Produce designs a professional Arabic agency would ship: correct RTL typography, real hierarchy, consistent series, exact platform sizes, checked before delivery. Designs are written as HTML/CSS (one `<section class="canvas">` per image) and rendered to PNG with headless Chromium.

`<skill>` below means this skill's directory.

## Files
- `scripts/new_project.sh <dir> [template]` — sets up a work folder: `kit/` (fonts, base.css, icons.css, textures), `images/`, `out/`.
- `scripts/render.mjs <file.html> [--out-dir out] [--sheet] [--debug] [--jpg] [--scale 2] [--only 1,3]` — renders every canvas to an exact-size image and runs QA (fallback fonts, clipped/overflowing text, safe zones, overlaps, tiny text, contrast, Arabic letter-spacing/italic, broken images, leftover placeholders). Exit 3 = warnings to fix.
- `scripts/palette_from_image.py <img> [--css]` — real hex colours from a logo, product or feed screenshot.
- `scripts/contrast.py "#fg" "#bg"` — WCAG contrast for a colour pair, with the nearest passing shade.
- `references/arabic-typography.md` — **read first**: bundled font catalogue, pairings, size scale, RTL/bidi rules, copy limits.
- `references/styles.md` — 8 style recipes (Soft Minimal, Warm Earthy, Editorial, Luxury Dark, Fresh Pastel, Bold Promo, Natural Wellness, Occasion Heritage) and how to show directions.
- `references/layouts.md` — layout recipes for each post type + the professional checklist.
- `references/platform-specs.md` — sizes, `data-format` names, safe zones, Arabic-UI notes.
- `references/brand-kit.md` — build/reuse a brand kit for a client.
- `assets/templates/` — tested starting points: `product-post`, `offer-story`, `quote-post`, `tips-carousel` (5 slides), `occasion-post`, `lifestyle-photo` (photo + photo-free versions).

## Workflow

### 1. Brief
Get, from the message or by asking (one short round, only what's missing):
- **Who**: brand/account name, what they sell, audience, dialect (Saudi/Gulf, Yemeni, Egyptian, MSA).
- **What**: post type, platform/format, how many images (single, carousel of N, set of stories).
- **Copy**: the exact text, prices, dates, offer terms, contact/handle. Never invent prices, offers, product claims, reviews or contact details — use the user's, or leave clearly marked fields and say so.
- **Assets**: logo, product photos, brand colours/fonts; any accounts whose look they like.
Defaults when unanswered: feed post = `portrait` 1080×1350; Western digits; brand voice in the user's own dialect; style chosen from the product category (see styles.md). State the defaults you took in one line.

### 2. Brand kit
If the user gave a brand kit file, use it. If designing for a known client "in their identity", pull colours from their logo/posts with `palette_from_image.py` and match their fonts' feel from the catalogue. Otherwise start from the closest recipe. For a client you'll design for again, fill the template in `references/brand-kit.md` and deliver it with the designs.

### 3. Art direction
Pick a recipe from `references/styles.md` and a layout from `references/layouts.md`.
For a new brand or campaign where the user hasn't fixed a look, show **3 directions** of the key image first (three canvases in one file, `--sheet`), ask which one, then produce the full set. Skip this when the style is already clear or the user wants it fast.

### 4. Copy
Write/trim the Arabic copy before layout, within the limits in arabic-typography.md §7. Headline = the benefit or the hook, not the brand name. One CTA. Check hamza, taa marbuta and alif maqsura spelling in every line. If you had to shorten the user's text, show them the final wording when delivering.

### 5. Imagery
In order of preference:
1. **User's photos / product images** → copy into `images/`. Use transparent cut-outs on shapes for products; `object-fit: cover` + `--focus` for photos. If a product needs its background removed and a background-removal tool (e.g. Canva's) is connected, offer it.
2. **AI-generated images** via a connected image tool, only when the user wants them; it may spend their credits, so ask before generating more than one. **Never let an image model write Arabic text** — generate the scene with no text and add all text in HTML.
3. **Photo-free**: shapes (arch, blob, disc), gradients, `kit/textures/leaf-shadow.svg` + `.sunlight`, `.pattern-star8`, simple inline SVG illustrations, icons (`<span class="icon i-NAME"></span>`, names in `kit/ICONS.md`).
Never use photos of real public figures, copyrighted characters, other brands' artwork, or fake reviews/testimonials.

### 6. Build
```bash
bash <skill>/scripts/new_project.sh work/<project> [template]
```
Each image is one section; slides of a carousel are consecutive sections in one file:
```html
<html lang="ar" dir="rtl"> … <link rel="stylesheet" href="kit/fonts/fonts.css"><link rel="stylesheet" href="kit/base.css"><link rel="stylesheet" href="kit/icons.css">
<style>:root{ --bg:…; --ink:…; --muted:…; --accent:…; --font-display:'El Messiri'; --font-body:'IBM Plex Sans Arabic'; --font-latin:'Cormorant Garamond'; }</style>
<section class="canvas grain" data-format="portrait" data-name="cover"> … </section>
```
Non-negotiables (details in arabic-typography.md):
- Fonts only from the bundled catalogue (exact family names); max two Arabic families (+ one calligraphic accent).
- No `letter-spacing`, italics or text-transform on Arabic. Line-height ≥ 1.15 headlines, ≥ 1.55 body.
- Isolate every LTR run: `.num` for numbers/prices, `.ltr` for handles/URLs/phones, `.latin` for Latin accent words. Percent: number then `%` in one LTR run.
- Absolute positioning inside `.canvas` for the main blocks, margins from `--m`; keep text inside the platform safe zone.
- Accent colour ≤ 10% of the area; one focal point; three text levels max.
- Decorative text (giant numerals, watermark words) gets `data-deco`; logo/product boxes get `data-key="logo"` so safe zones are checked.

### 7. Render and review — never skip
```bash
cd work/<project> && node <skill>/scripts/render.mjs design.html --out-dir out --sheet
```
1. Fix every warning and re-render until clean (or until each remaining warning is a deliberate choice you can justify — say which).
2. **Look at every PNG** with the Read tool (and the `-sheet.png` for sets). Use `--debug` to see safe zones and text boxes when placement is in doubt. Check:
   - Arabic letters joined and shaped correctly, no boxes/tofu, no clipped dots or marks, numbers and % in the right order.
   - Hierarchy obvious at thumbnail size (the sheet is a good proxy for the feed): headline readable, CTA findable.
   - Margins equal, edges aligned, nothing "almost" aligned; text not on a busy part of a photo.
   - Series consistency: same frame, sizes, colours and positions on every slide.
   - Spelling and the user's facts (prices, dates, handles) exactly as given.
3. Make at least one refinement pass after the first look — the first render is a draft.

### 8. Deliver
- Send the final PNGs with SendUserFile (one call; carousels in order, plus the sheet so they can see the set). Output names come from the HTML file name and `data-name`, so name the file after brand and post (`bun-launch.html` → `bun-launch-01-cover.png`).
- Keep the `.html` source and `kit/` together; offer the source if they want to edit later. If they want an editable design and a Figma or Canva connector is available, offer to move it there.
- In the reply: one line on what was made, any defaults/assumptions, any shortened copy, and (if useful) a ready caption with a few relevant hashtags in the brand's dialect.
- For a client you'll design for again, also send `brand-kit-<name>.md`.

## Revisions
Edit the HTML (tokens, copy, positions) and re-render only the changed canvases with `--only`. Keep everything else identical so the series stays consistent. When the user says a direction doesn't feel right, change the recipe (palette + fonts + shapes together), not just one colour.
