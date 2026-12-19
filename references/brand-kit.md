# Brand kit

A brand kit keeps every design for one client or account consistent. Build one the first time you design for a brand; reuse it after.

## Where it comes from (in this order)
1. A brand kit file the user gives (`brand-kit-<name>.md` from an earlier session) — use it as is.
2. The user's logo / brand guide / existing posts: run `python3 scripts/palette_from_image.py <image> --css` on the logo and on a screenshot of their feed to get real hex values; read fonts from the guide if any.
3. Their answers to 2–3 quick questions (what they sell, who it's for, 2–3 accounts whose look they like).
4. Nothing at all: pick the nearest recipe in `references/styles.md` and say so in one line.

Shop identities matter: when designing for a client "in their identity", take colours from their logo and existing posts, not from a recipe.

## Template (save as `brand-kit-<name>.md` and send it to the user so it can be reused)

```markdown
# Brand kit — <name>
Updated: YYYY-MM-DD · Source: <logo file / brand guide / chosen recipe>

## Identity
- Name (Arabic / Latin): 
- What they sell / do: 
- Audience: 
- Voice & dialect: (e.g. Saudi casual, warm, short sentences)
- Handles / contact: @… · WhatsApp +… · website

## Colours
| Token | Hex | Use |
|---|---|---|
| --bg | | main background |
| --surface | | cards |
| --ink | | text |
| --muted | | secondary text (≥ 4.5:1 on --bg) |
| --accent | | CTA, prices, key words (≤ 10%) |
| --accent-ink | | text on accent |

## Type
- Display: <family + weight>
- Body: <family + weight>
- Latin accent: <family>
- Numerals: Western / Eastern

## Style
- Recipe: <from styles.md> + adjustments
- Shapes: (arch / capsule / blob / sharp)
- Texture: grain on/off, strength
- Photo direction: 

## Logo
- File(s): 
- Placement: (e.g. top-right, 40px tall, never on busy photo)

## Rules
- Always: 
- Never: 
```

Check contrast of the palette before saving: `python3 scripts/contrast.py "<muted>" "<bg>"` and `python3 scripts/contrast.py "<accent-ink>" "<accent>"`. Propose the nearest passing shade rather than silently changing a brand colour.
