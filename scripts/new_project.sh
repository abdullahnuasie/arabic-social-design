#!/usr/bin/env bash
# Set up a design folder with the font/icon kit, optionally starting from a template.
#   bash new_project.sh <folder> [template-name]
#   bash new_project.sh work/coffee-launch product-post
# Templates: see assets/templates/*.html (name without .html). Without a template an empty
# starter design.html is written. Existing design files are never overwritten.
set -euo pipefail
SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="${1:?usage: new_project.sh <folder> [template]}"
TPL="${2:-}"
mkdir -p "$DEST/kit" "$DEST/images" "$DEST/out"
cp -R "$SKILL_DIR/assets/kit/." "$DEST/kit/"

if [[ -n "$TPL" ]]; then
  SRC="$SKILL_DIR/assets/templates/$TPL.html"
  [[ -f "$SRC" ]] || { echo "no template '$TPL'. Available:"; ls "$SKILL_DIR/assets/templates" | sed 's/\.html$//'; exit 2; }
  if [[ -e "$DEST/$TPL.html" ]]; then echo "exists, not overwritten: $DEST/$TPL.html"; else cp "$SRC" "$DEST/$TPL.html"; fi
  echo "ready: $DEST/$TPL.html"
elif [[ ! -e "$DEST/design.html" ]]; then
  cat > "$DEST/design.html" <<'HTML'
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="kit/fonts/fonts.css">
<link rel="stylesheet" href="kit/base.css">
<link rel="stylesheet" href="kit/icons.css">
<style>
  :root {
    --bg: #F6F1EA; --ink: #2B2420; --muted: #7A6B60; --accent: #B5714F; --accent-ink: #fff;
    --font-display: 'El Messiri'; --font-body: 'IBM Plex Sans Arabic'; --font-latin: 'Cormorant Garamond';
  }
</style>
</head>
<body>
  <section class="canvas grain" data-format="portrait" data-name="post">
    <div class="frame">
      <p class="kicker">عنوان صغير</p>
      <h1>العنوان الرئيسي هنا</h1>
    </div>
  </section>
</body>
</html>
HTML
  echo "ready: $DEST/design.html"
fi
echo "kit:   $DEST/kit   (fonts, base.css, icons.css, textures)   images: $DEST/images   renders: $DEST/out"
