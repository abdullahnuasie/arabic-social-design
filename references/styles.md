# Style recipes (lifestyle + social)

Each recipe is a complete art direction: palette tokens, fonts, composition moves, texture, imagery and what to avoid. Paste the `:root` block into the design, then adapt to the brand. When the user has brand colours, keep the recipe's *structure* and swap the palette (keep its 60-30-10 proportions).

## Contents
1. Soft Minimal (هادئ ناعم)
2. Warm Earthy (ترابي دافئ)
3. Editorial Magazine (مجلة تحريرية)
4. Luxury Dark (فخامة داكنة)
5. Fresh Pastel (باستيل منعش)
6. Bold Promo (ترويجي جريء)
7. Natural Wellness (طبيعي صحي)
8. Occasion Heritage (مناسبات وتراث)
9. Choosing and showing directions

---

## 1. Soft Minimal — هادئ ناعم
Calm, airy, "clean girl" lifestyle; skincare, perfume, home, cafés, personal lifestyle accounts.
```css
:root { --bg:#F4EEE6; --surface:#FBF8F4; --ink:#2E2723; --muted:#6C5D53; --accent:#8F5238; --accent-ink:#fff;
        --font-display:'El Messiri'; --font-body:'IBM Plex Sans Arabic'; --font-latin:'Cormorant Garamond'; --grain:.08; }
```
- Composition: lots of empty space (40%+ of the canvas), one arch or capsule frame, asymmetric: image left, text right.
- Details: thin 2px rules, a single small accent dot or sun circle, italic Latin label (Est. 2026, vol. 03).
- Imagery: soft daylight photos, neutral props, product cut-out on a sand-coloured arch.
- Avoid: more than one accent colour, heavy shadows, bold 900 weights, emoji.

## 2. Warm Earthy — ترابي دافئ
Boho, handmade, coffee, ceramics, fashion basics, slow living.
```css
:root { --bg:#EFE5D8; --surface:#F8F2EA; --ink:#3A2A21; --muted:#6A5546; --accent:#A84B26; --accent-ink:#FFF8F0;
        --font-display:'Readex Pro'; --font-body:'Readex Pro'; --font-latin:'Cormorant Garamond'; --grain:.12; }
/* extras: olive #6B6B45, clay #E2CDB5, sand #D9C6AE */
```
- Composition: organic blobs (`.blob`), half-cropped circles ("sun"), rounded cards, big faint italic numerals.
- Texture: grain on, `.paper` or a soft radial highlight.
- Imagery: warm-toned photos, linen, wood, plants; palm-shadow texture for photo-free posts.
- Avoid: cold greys, neon, sharp geometric frames.

## 3. Editorial Magazine — مجلة تحريرية
Quotes, articles, thought leadership, fashion lookbooks, "issue" series.
```css
:root { --bg:#F6F2EC; --ink:#1B1816; --muted:#5F5852; --accent:#A3432C; --line:rgba(27,24,22,.2);
        --font-display:'Amiri'; --font-body:'IBM Plex Sans Arabic'; --font-latin:'Playfair Display'; --grain:.09; }
```
- Composition: masthead line (label + issue number) with a 2px rule, strong grid, big serif quote marks, numbered sections.
- Type does the work: large Amiri 700 headline, small sans details. Accent colour on 1–3 words only.
- Imagery: full-bleed photo with text on a veil, or no image at all.
- Avoid: rounded pills, playful icons, gradients.

## 4. Luxury Dark — فخامة داكنة
Perfume, oud, jewellery, watches, premium restaurants, evening launches.
```css
:root { --bg:#12100E; --surface:#1C1915; --ink:#F2E9DA; --muted:#B9AC98; --accent:#C9A96E; --accent-ink:#12100E;
        --font-display:'El Messiri'; --font-body:'Readex Pro'; --font-latin:'Cormorant Garamond'; --grain:.06; }
```
- Composition: centred and symmetrical, fine gold frames (1.5–3px), generous margins, small text.
- Light: one soft spotlight (`radial-gradient` lighter behind the product), product with a long soft shadow.
- Latin accents in tracked caps (`.latin.caps`). Gold for lines and small text only, not big fills.
- Avoid: bright colours, many elements, heavy weights, discount stickers (luxury rarely shouts prices).

## 5. Fresh Pastel — باستيل منعش
Sweets, kids, juice bars, beauty for young audiences, playful lifestyle.
```css
:root { --bg:#FFF1E8; --surface:#FFFFFF; --ink:#2D2A32; --muted:#5E5866; --accent:#C23B6B; --accent-ink:#fff;
        --font-display:'Lemonada'; --font-body:'Rubik'; --font-latin:'Montserrat'; --grain:.05; }
/* pastel set: blush #F7D6D0, butter #FFF1C1, mint #CFE8DC, lilac #DCD3F0, sky #D4E8F7 */
```
- Composition: rounded cards (radius 36–48px), sticker badges (`.badge`) slightly rotated (−6°…8°), icon bubbles.
- Two pastels max as backgrounds + one saturated accent for CTA/price.
- Avoid: thin light fonts on pastel (low contrast), pure black, too many stickers.

## 6. Bold Promo — ترويجي جريء
Sales, discounts, launches, "limited time", Black Friday / White Friday, store openings.
```css
:root { --bg:#17362F; --ink:#F5EEDF; --muted:#CFC6B2; --accent:#F2C14E; --accent-ink:#17362F;
        --font-display:'Lalezar'; --font-body:'Alexandria'; --font-latin:'Montserrat'; --grain:.14; }
/* alternatives: deep plum #3A1E3B + coral #FF7A59 · navy #14213D + orange #FCA311 · black #111 + lime #C6F432 */
```
- The number is the hero (220–340px). Then: what (≤ 5 words), until when, one CTA.
- Composition: centred stack, product on a solid disc, concentric rings or diagonal bands for energy.
- High contrast; one accent used for the number, the disc and the CTA.
- Avoid: more than one offer per design, tiny conditions text, star-burst clip-art, red+green+yellow together.

## 7. Natural Wellness — طبيعي صحي
Herbs, organic food, clinics, spas, fitness, healthy cafés.
```css
:root { --bg:#F3F5EE; --surface:#FFFFFF; --ink:#1F2B22; --muted:#4F5E52; --accent:#3A7552; --accent-ink:#fff;
        --font-display:'Almarai'; --font-body:'Tajawal'; --font-latin:'Cormorant Garamond'; --grain:.06; }
/* extras: sage #9CAF88, leaf #5C6B47, citrus #F2B544 (tiny accents only) */
```
- Composition: airy, ingredient call-outs with thin leader lines or small icon list (`i-leaf`, `i-droplet`, `i-sprout`).
- Imagery: ingredients on white or stone, hands, daylight.
- Avoid: medical claims the user didn't provide, aggressive red, crowded ingredient lists.

## 8. Occasion Heritage — مناسبات وتراث
Ramadan, Eid, national days, Hijri new year, weddings, heritage brands.
```css
:root { --bg:#0E1A2B; --ink:#F3E9D2; --muted:#C9BFA8; --gold:#CFA864; --accent:#CFA864;
        --font-display:'Aref Ruqaa'; --font-body:'Amiri'; --font-latin:'Cormorant Garamond'; --grain:.16; }
/* variants: emerald #0F3B2E + gold · maroon #4A1420 + gold · Saudi national day green #006C35 + white */
```
- Elements: `.pattern-star8` lattice at 10–18% opacity faded towards the centre, arch window outlines, crescent (SVG), small sparkles.
- Greeting in Ruqaa or Rakkas (≤ 3 words); sub-line in Amiri; brand quiet at the bottom.
- Respect: spell greetings exactly; never use Quran verses or the names of God as decoration; no flags upside-down or recoloured.

## 9. Choosing and showing directions

- Brand with an identity → use its colours/fonts inside the closest recipe.
- Personal lifestyle account → Soft Minimal, Warm Earthy or Editorial suit most; ask which accounts they like the feel of.
- New brand or campaign and the user hasn't chosen a look → render **three directions** of the same key slide (e.g. the cover or the main offer) in one HTML file, three `<section class="canvas">`, each with its own `:root`-like tokens scoped by a class (`.dir-a { --bg: … }`), and run `render.mjs --sheet`. Send the sheet, ask which direction, then produce the full set in that direction.
- Keep a series consistent: same tokens, margins, header/footer and number style across every post of a campaign.
