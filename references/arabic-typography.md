# Arabic typography for social designs

Read this before choosing fonts or setting any Arabic text.

## Contents
1. Bundled fonts: what each one is for
2. Proven pairings
3. Size scale for a 1080-wide canvas
4. Rules that keep Arabic looking professional
5. Mixing Arabic with numbers, Latin, handles and prices
6. Punctuation and numerals
7. Copy length per format

---

## 1. Bundled fonts (all in `kit/fonts/fonts.css`, use the exact family name)

Variable fonts accept any weight in their range. Static fonts only have the listed weights; anything else is faked by the browser.

| Family | Type | Weights | Character | Use it for |
|---|---|---|---|---|
| `Cairo` | sans | 200–1000 | Friendly, wide, very legible | Promos, prices, bold headlines, UI-like posts |
| `Tajawal` | sans | 300 400 500 700 800 900 | Clean, compact, slightly geometric | Body text, captions in the design, Gulf brands |
| `IBM Plex Sans Arabic` | sans | 300 400 500 600 700 | Neutral, modern, editorial | Body text, minimal / corporate / lifestyle |
| `Readex Pro` | sans | 160–700 | Soft geometric, contemporary | Lifestyle, wellness, tech-friendly; light weights look premium |
| `Alexandria` | sans | 100–900 | Geometric, strong at heavy weights | Modern brands, headlines, numbers |
| `Almarai` | sans | 300 400 700 800 | Popular Saudi look, sturdy | Saudi retail, food, everyday brands |
| `Noto Sans Arabic` | sans | 100–900 | Widest glyph coverage (Persian/Urdu letters) | Fallback, long text, unusual characters |
| `Changa` | sans | 200–800 | Condensed, techy, sporty | Sports, gaming, energetic promos |
| `Rubik` | sans | 300–900 | Rounded corners, playful-modern | Kids, food, casual brands |
| `Amiri` | naskh serif | 400 700 | Classical book Naskh | Quotes, luxury, heritage, editorial headlines |
| `Markazi Text` | naskh-ish serif | 400–700 | Elegant, calm reading face | Editorial body, poetic captions |
| `Noto Naskh Arabic` | naskh | 400–700 | Neutral Naskh | Formal text, religious occasions (sub-lines) |
| `El Messiri` | display serif-ish | 400–700 | Elegant, modern-classic | Lifestyle headlines, beauty, fashion, cafés |
| `Reem Kufi` | kufi display | 400–700 | Geometric Kufi with long baselines | Headlines with character, heritage-modern |
| `Noto Kufi Arabic` | kufi sans | 100–900 | Strong, square | Bold statements, signage feel |
| `Lalezar` | heavy display | 400 | Fat, poster-like | Discounts, big numbers, loud promos (headline only) |
| `Rakkas` | decorative display | 400 | Calligraphic, theatrical | Event titles, food, festive (2–3 words only) |
| `Aref Ruqaa` | Ruqaa calligraphy | 400 700 | Handwritten Ruqaa | Greetings, occasions, signatures (≤ 3 words) |
| `Baloo Bhaijaan 2` | rounded | 400–800 | Bubbly, warm | Kids, sweets, playful pastel posts |
| `Lemonada` | rounded display | 300–700 | Wide, cheerful | Playful headlines, cafés, juice bars |
| `Marhey` | handwritten-ish | 300–700 | Casual marker feel | Fun, Gen-Z, stickers, doodle style |
| `Playfair Display` | Latin serif | 400–900 + italic | High-contrast fashion serif | Latin accents in luxury / editorial |
| `Cormorant Garamond` | Latin serif | 300–700 + italic | Delicate, refined | Latin labels in soft minimal / lifestyle |
| `Montserrat` | Latin sans | 100–900 | Geometric | Latin labels in bold / modern styles |

The Latin-only families have no Arabic glyphs: use them only on `.latin` spans.

## 2. Proven pairings (display + body [+ Latin accent])

| Mood | Display | Body | Latin accent |
|---|---|---|---|
| Soft minimal / clean girl | El Messiri 600 | IBM Plex Sans Arabic 300–400 | Cormorant Garamond italic |
| Warm earthy / boho | Readex Pro 600–700 | Readex Pro 300–400 | Cormorant Garamond italic |
| Editorial magazine | Amiri 700 | IBM Plex Sans Arabic 400 | Playfair Display caps |
| Luxury dark | El Messiri 500 or Amiri 700 | Readex Pro 300 | Cormorant Garamond caps, tracked |
| Fresh pastel / playful | Lemonada 600 or Baloo Bhaijaan 2 700 | Rubik 400 | Montserrat |
| Bold promo | Lalezar or Cairo 900 | Alexandria 500 | Montserrat 700 |
| Saudi retail / everyday | Almarai 800 | Almarai 400 or Tajawal 400 | Montserrat |
| Occasion / heritage | Aref Ruqaa 700 (greeting only) | Amiri 400 | Cormorant Garamond |
| Tech / modern startup | Alexandria 700 | IBM Plex Sans Arabic 400 | Montserrat |

Two Arabic families per design, maximum. A third face is allowed only for a 1–3 word calligraphic accent (Ruqaa / Rakkas).

## 3. Size scale (canvas 1080 wide; scale linearly for other widths)

Arabic glyphs look smaller than Latin at the same px size and carry dots and marks above and below, so sizes and line-heights are larger than Latin norms.

| Role | Size | Weight | Line-height |
|---|---|---|---|
| Hero number (discount, price) | 220–340px | heavy | 0.9–1.05 (digits only) |
| Headline (h1) | 88–130px | 600–800 | 1.15–1.3 |
| Sub-headline (h2) | 60–92px | 600–700 | 1.2–1.3 |
| Lead / tip body | 38–46px | 300–400 | 1.6–1.75 |
| Body / details | 32–36px | 400 | 1.6–1.7 |
| Labels, kicker, footer | 26–32px | 500–600 | 1.3–1.5 |
| Absolute floor | 24px (fine print only, mark `data-small-ok`) | | |

Headline-to-body size ratio ≥ 2.5 : 1. Weak contrast between levels is the most common "amateur" signal.

## 4. Rules that keep Arabic looking professional

- `<html lang="ar" dir="rtl">`. Right edge is the start: align headlines and blocks to the right unless the composition is deliberately centred.
- **Never letter-space Arabic** (`letter-spacing` breaks or stretches letter joins). For a spaced look use a Latin label instead.
- **Never italicise Arabic** — browsers fake a slant. Emphasise with weight, colour or the accent colour.
- **No `text-transform`, no all-caps logic** for Arabic.
- Line-height ≥ 1.15 on headlines, ≥ 1.55 on body. Tight leading makes dots and descenders of one line hit the next.
- Never put Arabic text in a box with `overflow: hidden` sized to the exact line-height: marks (ـّـ ـًـ) get clipped. `render.mjs` flags it.
- `text-wrap: balance` on headlines (set in base.css) avoids one-word last lines. Still read the result: break lines by meaning (`<br>`) when balance splits a phrase badly.
- Kashida (ـ) elongation: only as a deliberate display effect in one word, never to justify body text. Don't use `text-align: justify` on short social copy.
- Diacritics (tashkeel): add only where meaning is ambiguous or for a classical feel; full tashkeel on a headline looks busy.
- Calligraphic fonts (Aref Ruqaa, Rakkas): maximum 3 words, large size, never for prices or information.
- Light weights (≤ 300) only at ≥ 40px and on calm backgrounds.

## 5. Mixing Arabic with numbers, Latin, handles and prices

Bidirectional text is where Arabic designs break. Isolate every left-to-right run:

```html
<span class="num">189</span> ر.س                 <!-- price: number isolated, currency after -->
<span class="ltr">@yourbrand</span>              <!-- handles, URLs, emails -->
<span class="ltr">+966 50 123 4567</span>        <!-- phone numbers -->
<span class="latin caps">new collection</span>  <!-- Latin words styled as accents -->
```

- Discount with percent: put number and sign in one LTR run: `<span class="num">50%</span>` (or a flex row with `direction: ltr`) so it never renders as `%50`.
- Ranges and dates: `<span class="num">12–15</span> ديسمبر`.
- Currency: Saudi `ر.س` or `ريال`; Yemeni `ر.ي` or `ريال`; Emirati `د.إ`; write it after the number. For the new Saudi riyal symbol, use the official SVG only if the user provides it (fonts don't have it yet).
- Brand names in Latin inside an Arabic sentence: wrap in `.ltr` or `<bdi>`.

## 6. Punctuation and numerals

- Arabic comma `،`, semicolon `؛`, question mark `؟`. Full stop `.` as usual. Quotes: `«…»` or `"…"`.
- Choose one numeral system per design: Western digits (0-9) are standard in Saudi/Gulf/Yemeni marketing and prices; Eastern Arabic digits (٠-٩) suit formal or traditional pieces. Never mix them on one canvas.
- Don't end headlines with a full stop. Body sentences may.

## 7. Copy length per format

| Format | Headline | Supporting text | CTA |
|---|---|---|---|
| Feed post | ≤ 6 words (2 lines) | ≤ 16 words | ≤ 3 words |
| Story / status | ≤ 5 words | ≤ 10 words | ≤ 2 words |
| Carousel slide | ≤ 7 words | ≤ 25 words | last slide only |
| Quote post | — | ≤ 22 words quote | — |
| Offer | the number is the headline | what + until when | ≤ 2 words |

If the user's copy is longer, shorten it and show them the shortened version; put the rest in the caption.
Dialect: match the brand voice (Saudi/Gulf, Yemeni, Egyptian, MSA). Don't switch dialect mid-design. Check spelling of hamzas (أ/إ/ا), taa marbuta (ة/ه) and alif maqsura (ى/ي) in every line.
