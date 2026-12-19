<div dir="rtl">

# سكيل التصميم العربي للسوشيال ميديا واللايف ستايل

سكيل لـ Claude يصمم بوستات وستوريات وكاروسيلات احترافية **بالعربي (RTL)** ويسلّمها صور PNG بالمقاسات الدقيقة لكل منصة.

![نماذج من القوالب](docs/showcase.png)

## وش يسوي
- **24 خط عربي ولاتيني مضمّن**: Cairo، Tajawal، Almarai، Alexandria، El Messiri، Amiri، Aref Ruqaa، Lalezar وغيرها — يشتغل حتى لو ما فيه وصول لـ Google Fonts.
- **قواعد الطباعة العربية**: بدون تباعد حروف ولا مائل، ارتفاع أسطر يحمي النقاط والتشكيل، ترتيب صحيح للأرقام ونسبة الخصم والأسعار والمعرّفات.
- **8 ستايلات جاهزة**: هادئ ناعم، ترابي دافئ، مجلة تحريرية، فخامة داكنة، باستيل، ترويجي جريء، طبيعي صحي، مناسبات وتراث.
- **6 قوالب مجرّبة**: بوست منتج، ستوري عرض، اقتباس، كاروسيل نصائح (5 شرائح)، تهنئة رمضان/عيد، بوست لايف ستايل بصورة أو بدونها.
- **فحص جودة تلقائي قبل التسليم**: خط ناقص، نص مقصوص أو طالع من الكرت، المنطقة الآمنة لكل منصة، التداخل، التباين، الصور المكسورة.
- **ألوان الهوية من الشعار**: يستخرج ألوان أي متجر من شعاره أو صور منشوراته.
- مقاسات: إنستقرام وفيسبوك (بوست، ستوري، كاروسيل)، حالة واتساب، غلاف ريلز وتيك توك، X، لينكدإن، بنترست، غلاف فيسبوك، صورة يوتيوب.

## التثبيت
**claude.ai أو تطبيق Claude:** الإعدادات ← Skills ← Add from GitHub ← الصق `abdullahnuasie/arabic-social-design`
أو حمّل المستودع كملف ZIP وارفعه من صفحة Skills.

**Claude Code:**
```bash
git clone https://github.com/abdullahnuasie/arabic-social-design ~/.claude/skills/arabic-social-design
```

يحتاج Node.js مع Playwright/Chromium للتصيير، و Python مع Pillow لاستخراج الألوان.

## الاستخدام
اكتب لـ Claude مثلاً: «صمم لي بوست لهذا المنتج بهوية متجري» أو «سو لي كاروسيل 5 شرائح عن…» أو «ستوري عرض خصم 30%».

</div>

---

# Arabic Social & Lifestyle Design — a Claude skill

Professional Arabic (RTL) social-media and lifestyle graphics, rendered to exact-size PNGs: posts, carousels, stories, WhatsApp status, reel/TikTok covers, X/LinkedIn images, offers, quotes, tips and occasion greetings.

- 24 bundled Arabic + Latin fonts (no Google Fonts access needed)
- Arabic typography rules (no letter-spacing/italics on Arabic, safe line-heights, correct bidi for numbers, %, prices and handles)
- 8 style recipes, 6 tested templates, layout recipes per post type
- `scripts/render.mjs`: renders every `<section class="canvas">` and runs QA — fallback fonts, clipped or overflowing text, platform safe zones, overlaps, tiny text, contrast, broken images
- `scripts/palette_from_image.py`: brand palette from a logo or feed screenshot

**Install:** claude.ai → Settings → Skills → Add from GitHub → `abdullahnuasie/arabic-social-design`, or clone into `~/.claude/skills/` for Claude Code. Requires Node.js + Playwright (Chromium) and Python + Pillow.

## Credits
Rendering approach, platform specs and `contrast.py` adapted from [ArnavPuri/designskills](https://github.com/ArnavPuri/designskills) (MIT). Fonts: SIL OFL 1.1. Icons: Lucide (ISC) and Simple Icons (CC0). See `THIRD-PARTY-NOTICES.txt`.

MIT License.
