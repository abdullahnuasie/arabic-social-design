# Platform sizes and safe zones

`data-format` on a `<section class="canvas">` sets the size (in `kit/base.css`) and the safe zone that `render.mjs` checks. Safe zones are in px at canvas size: top, right, bottom, left.

| data-format | Size | Use | Safe zone (T R B L) |
|---|---|---|---|
| `portrait` | 1080×1350 (4:5) | Instagram/Facebook feed — **default for feed posts**, most screen space | 60 60 60 60 |
| `square` | 1080×1080 (1:1) | Feed when the user asks for square; quote cards | 60 all; profile grid crops to the central 810px width |
| `feed34` | 1080×1440 (3:4) | Instagram feed matching the 3:4 profile grid | 60 all |
| `story` | 1080×1920 (9:16) | Instagram/Facebook stories, **WhatsApp status**, Snapchat | 250 60 250 60 |
| `reel` | 1080×1920 | Reel cover / vertical video frame | 220 130 420 130 |
| `tiktok` | 1080×1920 | TikTok cover / frame | 200 140 480 140 |
| `landscape` | 1200×628 (1.91:1) | Facebook/LinkedIn link image, WhatsApp link preview | 50 all |
| `x` | 1200×675 (16:9) | X/Twitter in-feed image | 40 all |
| `linkedin` | 1200×627 | LinkedIn post image | 50 all |
| `pin` | 1000×1500 (2:3) | Pinterest pin | 80 50 80 50 |
| `fbcover` | 1640×624 | Facebook page cover (2× of 820×312) | 40 265 40 265 — phones show only the centre |
| `xheader` | 1500×500 | X/Twitter header | 60 40 60 40 — profile photo covers a bottom corner |
| `ytthumb` | 1280×720 | YouTube thumbnail | 40 all — timestamp covers bottom-left/right corner |

Custom size: `<section class="canvas" style="width:1584px;height:396px">` (no safe-zone check without a data-format).

## Notes that matter for Arabic audiences

- **Arabic app UI mirrors the screen.** In reels, the like/comment/share rail sits on the right in English UI and on the left in Arabic UI, so the reel zone keeps both sides clear. Stories' profile row and reply bar stay top and bottom.
- **Carousel direction.** Don't rely on an arrow alone to tell people which way to swipe (app language changes it). Pair the word «اسحب» / «اسحب للمزيد» with a chevron icon.
- **Profile grid.** Instagram shows feed posts as a 3:4 crop on the profile grid. A `square` post loses 135px on each side there — keep headline words inside the centre 810px (render prints a note).
- **Square vs portrait.** Default to `portrait` (4:5) for feed posts: it takes more of the phone screen. Use `square` only when asked or for a series already in square.
- **WhatsApp status** = story size; the bottom reply area is similar, keep the 250px margins.
- **Carousels:** every slide in one carousel must use the same format (the first slide sets the ratio). Keep it to ≤ 10 slides; 5–7 is the sweet spot.
- **Export:** PNG for graphics with text (crisp edges). Use `--jpg` only for photo-heavy designs when file size matters. `--scale 2` if the user wants extra-sharp files or print.
- **Paid ads**: Meta recommends keeping text light on ad images; for ads keep the headline short and put details in the ad text.
