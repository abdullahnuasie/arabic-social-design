# Layout recipes

Starting structures for the post types people ask for most. Bundled templates (in `assets/templates/`) are marked ★ — copy them with `new_project.sh <dir> <template>` and adapt instead of starting from zero.

## Contents
1. Grid and spacing system
2. Product post ★ product-post
3. Offer / discount ★ offer-story
4. Quote / thought ★ quote-post
5. Tips / educational carousel ★ tips-carousel
6. Lifestyle photo post ★ lifestyle-photo
7. Occasion greeting ★ occasion-post
8. Announcement / event
9. Menu / price list
10. Before–after and comparison
11. Testimonial (real reviews only)
12. "New arrival" product grid
13. Story sequences
14. What makes it look professional

---

## 1. Grid and spacing system
- Outer margin `--m`: 72–90px on 1080-wide canvases (bigger margin = more premium). Square posts that must survive the profile grid: 140–150px sides.
- Spacing steps: 8 · 16 · 24 · 32 · 48 · 64 · 96. Use the same steps everywhere in a series.
- Align to the right edge (RTL start). Centre only deliberately (offers, greetings, quotes).
- One focal point per canvas: the largest, highest-contrast thing. Everything else is visibly smaller.
- Group related items (price + CTA; name + handle). Space *between* groups is at least twice the space *inside* a group.

## 2. Product post ★
Header (brand right, small Latin label left) → kicker + headline (top, right-aligned, ≤ 2 lines) → product in an arch/capsule/disc on one side, details column on the other (lead, 2–3 feature lines with icons, price, CTA pill) → footer rule with handle + delivery/contact.
Variations: product centred on a disc with text above/below; full-bleed product photo with copy on a veil.

## 3. Offer / discount ★
Centred stack: brand + "limited" flag → «خصم يصل إلى» → giant number (`.num`, number then %, LTR) → what's on offer → product on a solid disc → until when (icon + text) → CTA pill.
One offer per design. Conditions (لفترة محدودة / حتى نفاد الكمية) in small text — never smaller than 26px.

## 4. Quote / thought ★
Masthead label + issue no. → big quote mark in accent → the quote (Amiri 700, 60–76px, ≤ 22 words) with 1–3 words in accent colour → rule + name/brand. Vertically centred between masthead and footer.

## 5. Tips / educational carousel ★
- Slide 1 cover: kicker + promise headline with a number («3 عادات…»), short subline, swipe cue («اسحب للمزيد» + `i-chevrons-left`), slide number.
- Middle slides: identical frame — header (brand + 0X/0N), one tip per slide: icon bubble, tip title (≤ 7 words), body (≤ 25 words), optional "tip box"; giant faint numeral as decoration (`data-deco`); progress dots.
- Last slide: recap or CTA: save / share / comment cards, handle.
- Render with `--sheet` and check the set as a whole: same margins, same baseline for titles, no slide denser than the others.

## 6. Lifestyle photo post ★
Full-bleed photo (`.photo.fill`, `--focus` to keep the subject) + bottom veil → Latin caps label + Arabic headline + one line → brand bar on top with a top veil. Put text on the calm/dark side of the photo, never across a face or the product.
Photo-free version: warm wall colour + `.sunlight` + `leaf-shadow.svg` + a simple SVG object (vase, cup, plant) on a shelf band.

## 7. Occasion greeting ★
Pattern lattice faded to the centre → arch window outline → symbol (crescent/lantern/brand mark) → greeting in Ruqaa (≤ 3 words) → one-line wish in Amiri → small divider → brand at the bottom, quiet.

## 8. Announcement / event
Kicker («ندعوكم» / «افتتاح») → event title (2 lines max) → details block as icon rows: `i-calendar-days` date, `i-clock` time, `i-map-pin` place → CTA («احجز مكانك») + registration contact in `.ltr`. A large date numeral can be the hero.

## 9. Menu / price list
Title + small intro → 4–7 rows max: item name (right) … dotted leader … price (left, `.num`) → note row (delivery / order channel). More items → split into a carousel by category. Item names 36–40px, prices bold.

## 10. Before–after / comparison
Two equal panels (top/bottom on portrait, right/left on landscape — in RTL "before" goes on the right or top). Labels «قبل» / «بعد» in pills; the "after" side more vivid. Same crop and scale for both photos.

## 11. Testimonial (real reviews only)
Only with a review the user actually received (screenshot or text they supply); never write reviews or names yourself. Layout: stars (`i-star`) → the review text (trimmed, not reworded in meaning) → first name / city as the user allows → product thumbnail. A screenshot of the real message framed on a phone shape also works.

## 12. "New arrival" product grid
2×2 or 1+2 grid of product tiles on surface cards, each with name + price; headline on top; consistent photo backgrounds (cut-outs on the same colour look most professional).

## 13. Story sequences
3–5 stories: hook → detail → proof/offer → CTA. Keep the top 250px and bottom 250px clear; leave the bottom zone empty on the CTA story where the user will place the link sticker. Big text (≥ 48px), one idea per story.

## 14. What makes it look professional (check before delivering)
- Consistent margins on all four sides; nothing "almost aligned".
- One accent colour, used for ≤ 10% of the area (CTA, key word, price).
- Real typographic hierarchy: 3 levels max per canvas, clearly different sizes.
- Breathing room: if in doubt, remove an element rather than shrink text.
- Shadows soft and consistent in direction; no hard default drop shadows.
- Icons from one set (`kit/ICONS.md`), same stroke and size; no emoji in designs.
- Photos: same colour temperature across a series; no stretched or pixelated images; logos never recoloured or distorted.
- Every slide of a set passes the squint test: blur your eyes — the focal point is still obvious.
