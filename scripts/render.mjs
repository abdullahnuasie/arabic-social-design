#!/usr/bin/env node
/**
 * render.mjs — render every <section class="canvas"> of an HTML design to an exact-size PNG/JPG
 * and run design QA (Arabic-aware). Part of the arabic-social-design skill.
 *
 * Usage:
 *   node render.mjs design.html                       # -> out/design.png  (or design-01.png, -02… for several canvases)
 *   node render.mjs design.html --out-dir out --sheet # + out/design-sheet.png contact sheet (carousels, options)
 *   node render.mjs design.html --debug               # + *-debug.png with safe zones and text boxes drawn
 *   node render.mjs design.html --jpg --quality 92    # JPG instead of PNG
 *   node render.mjs design.html --scale 2             # 2x pixels (e.g. 2160x2700) for print-ish crispness
 *   node render.mjs design.html --only 1,3            # render only canvases 1 and 3
 *
 * Canvas sizes come from data-format (square, portrait, feed34, story, reel, tiktok, landscape, x,
 * linkedin, pin, fbcover, xheader, ytthumb — see kit/base.css) or from inline width/height.
 * File names use data-name when set:  <section class="canvas" data-format="portrait" data-name="cover">
 *
 * QA checks (each prints a warning; exit code 3 if any):
 *   - a font failed to load, or text was drawn with a system fallback font (missing glyphs / wrong family)
 *   - text clipped by its own box or by an overflow:hidden parent, or spilling outside the canvas
 *   - text or [data-key] elements (logo, product) outside the platform safe zone
 *   - two separate text blocks overlapping
 *   - text smaller than the legibility floor (22px at 1080 wide; mark fine print with data-small-ok)
 *   - low contrast of text on a flat background colour
 *   - letter-spacing or italic on Arabic text (breaks letter joining / fake slant)
 *   - images that failed to load, and leftover .photo-placeholder blocks
 * Opt-outs (use sparingly): data-deco (decorative text: giant numbers, watermark words — skips every check),
 *   data-safe-ignore, data-overlap-ok, data-small-ok, data-contrast-ignore.
 */

import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

async function loadPlaywright() {
  try { return await import('playwright'); } catch {}
  try {
    const root = execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return createRequire(path.join(root, 'noop.js'))('playwright');
  } catch {}
  console.error('Error: Playwright not found. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

// Safe zones in px at the canvas's own size: [top, right, bottom, left]
const SAFE = {
  square: [60, 60, 60, 60], portrait: [60, 60, 60, 60], feed34: [60, 60, 60, 60],
  story: [250, 60, 250, 60],          // progress bar + profile on top, reply bar / link sticker at bottom
  reel: [220, 130, 420, 130],         // like/comment rail is on the right in LTR apps, on the LEFT in Arabic UI
  tiktok: [200, 140, 480, 140],
  landscape: [50, 50, 50, 50], x: [40, 40, 40, 40], linkedin: [50, 50, 50, 50],
  pin: [80, 50, 80, 50],
  fbcover: [40, 265, 40, 265],        // phones show only the centre ~1110px
  xheader: [60, 40, 60, 40],
  ytthumb: [40, 40, 40, 40],
};

function parseArgs(argv) {
  const a = { outDir: 'out', scale: 1, quality: 92, jpg: false, sheet: false, debug: false, only: null };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const next = () => { if (i + 1 >= argv.length) throw new Error(`${k} needs a value`); return argv[++i]; };
    if (k === '--out-dir') a.outDir = next();
    else if (k === '--scale') a.scale = Number(next());
    else if (k === '--quality') a.quality = Number(next());
    else if (k === '--jpg') a.jpg = true;
    else if (k === '--sheet') a.sheet = true;
    else if (k === '--debug') a.debug = true;
    else if (k === '--only') a.only = next().split(',').map(Number).filter(Boolean);
    else if (k === '-h' || k === '--help') a.help = true;
    else if (k.startsWith('--')) throw new Error(`unknown option ${k}`);
    else rest.push(k);
  }
  a.target = rest[0];
  return a;
}

// ---------------------------------------------------------------- in-page analysis
// Runs inside the page. Tags text elements with data-asd-id so CDP can query their fonts.
function analyse(SAFE) {
  const AR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const canvases = [...document.querySelectorAll('.canvas')];
  let uid = 0;
  const parseRGBA = (s) => {
    const m = s && s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const lum = ({ r, g, b }) => {
    const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (x, y) => { const L1 = lum(x), L2 = lum(y); return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); };
  const blend = (fg, bg, a) => ({ r: fg.r * a + bg.r * (1 - a), g: fg.g * a + bg.g * (1 - a), b: fg.b * a + bg.b * (1 - a) });
  const snippet = (el) => (el.innerText || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const hasDirectText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    let o = 1; for (let e = el; e && e !== document.body; e = e.parentElement) o *= Number(getComputedStyle(e).opacity);
    return o > 0.05;
  };
  const closestAttr = (el, attr, stop) => { for (let e = el; e && e !== stop.parentElement; e = e.parentElement) if (e.hasAttribute(attr)) return true; return false; };
  const blockOf = (el, canvas) => {
    for (let e = el; e && e !== canvas; e = e.parentElement) {
      const d = getComputedStyle(e).display;
      if (!d.startsWith('inline') || d === 'inline-block' || d === 'inline-flex' || d === 'inline-grid') return e;
    }
    return el;
  };

  return canvases.map((canvas, index) => {
    const cr = canvas.getBoundingClientRect();
    const fmt = canvas.dataset.format || '';
    const s = SAFE[fmt] || null;
    const safe = s ? { top: cr.top + s[0], right: cr.right - s[1], bottom: cr.bottom - s[2], left: cr.left + s[3] } : null;
    const warnings = [];
    const notes = [];
    const scaleFactor = cr.width / 1080;

    const textEls = [...canvas.querySelectorAll('*')].filter((el) => hasDirectText(el) && visible(el) && !el.closest('svg') && !el.closest('[data-deco]'));
    const ids = [];
    for (const el of textEls) { el.dataset.asdId = String(++uid); ids.push({ id: uid, text: snippet(el) }); }

    // blocks for geometry checks
    const blocks = [...new Set(textEls.map((el) => blockOf(el, canvas)))];
    const rects = blocks.map((b) => {
      // tight box: union of client rects of text content, falls back to element box
      // (vertical extent clamped to the block's own box: tall Arabic fonts paint above/below the line box)
      const box = b.getBoundingClientRect();
      const range = document.createRange(); range.selectNodeContents(b);
      const rs = [...range.getClientRects()].filter((r) => r.width > 0.5 && r.height > 0.5);
      if (!rs.length) return box;
      const u = rs.reduce((u, r) => ({ left: Math.min(u.left, r.left), top: Math.min(u.top, r.top), right: Math.max(u.right, r.right), bottom: Math.max(u.bottom, r.bottom) }),
        { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity });
      return { left: u.left, right: u.right, top: Math.max(u.top, box.top), bottom: Math.min(u.bottom, box.bottom) };
    });

    blocks.forEach((b, i) => {
      const r = rects[i];
      const t = snippet(b);
      // spills outside canvas
      if (r.left < cr.left - 1 || r.right > cr.right + 1 || r.top < cr.top - 1 || r.bottom > cr.bottom + 1)
        warnings.push(`text "${t}" spills outside the canvas`);
      // clipped by self or an overflow:hidden ancestor inside the canvas
      for (let e = b; e && e !== canvas; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.overflow === 'visible' && cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
        const er = e.getBoundingClientRect();
        if (e === b ? (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2)
                    : (r.left < er.left - 1 || r.right > er.right + 1 || r.top < er.top - 1 || r.bottom > er.bottom + 1)) {
          warnings.push(`text "${t}" is clipped by ${e === b ? 'its own box' : '<' + e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ')[0] : '') + '>'}`);
          break;
        }
      }
      // spills out of the nearest visible box (card, pill, button) even when overflow is visible
      for (let e = b; e && e !== canvas; e = e.parentElement) {
        const cs = getComputedStyle(e);
        const bgc = parseRGBA(cs.backgroundColor);
        const painted = (bgc && bgc.a > 0.05) || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderRightWidth) > 0;
        if (!painted) continue;
        const er = e.getBoundingClientRect();
        if (r.left < er.left - 2 || r.right > er.right + 2) warnings.push(`text "${t}" runs out of its box <${e.tagName.toLowerCase()}${e.className ? '.' + String(e.className).split(' ')[0] : ''}> — shorten it or widen the box`);
        break;
      }
      // safe zone
      if (safe && !closestAttr(b, 'data-safe-ignore', canvas)) {
        if (r.left < safe.left - 1 || r.right > safe.right + 1 || r.top < safe.top - 1 || r.bottom > safe.bottom + 1)
          warnings.push(`text "${t}" is outside the ${fmt} safe zone (platform UI may cover it)`);
      }
      if (fmt === 'square' && !closestAttr(b, 'data-safe-ignore', canvas)) {
        const gl = cr.left + cr.width * 0.125, gr = cr.right - cr.width * 0.125;
        if (r.left < gl || r.right > gr) notes.push(`"${t}" falls outside the 3:4 profile-grid crop (fine in the feed, cut on the grid)`);
      }
    });

    // overlaps between separate blocks
    for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < blocks.length; j++) {
      const a = blocks[i], b = blocks[j];
      if (a.contains(b) || b.contains(a)) continue;
      if (closestAttr(a, 'data-overlap-ok', canvas) || closestAttr(b, 'data-overlap-ok', canvas)) continue;
      const ra = rects[i], rb = rects[j];
      const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
      const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
      if (w > 8 && h > 8) {   // boxes include font ascent/descent, so ignore hairline touches
        const area = Math.min((ra.right - ra.left) * (ra.bottom - ra.top), (rb.right - rb.left) * (rb.bottom - rb.top));
        if (w * h > area * 0.06) warnings.push(`text "${snippet(a)}" overlaps "${snippet(b)}" — check the image; tall display fonts can trigger this without a visible clash`);
      }
    }

    // per text element: size, Arabic misuse, contrast
    for (const el of textEls) {
      const cs = getComputedStyle(el);
      const t = snippet(el);
      const fs = parseFloat(cs.fontSize);
      if (fs < 22 * scaleFactor && !closestAttr(el, 'data-small-ok', canvas))
        warnings.push(`text "${t}" is ${fs}px — below the ${Math.round(22 * scaleFactor)}px legibility floor`);
      const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('');
      if (AR.test(own)) {
        const ls = parseFloat(cs.letterSpacing);
        if (cs.letterSpacing !== 'normal' && Math.abs(ls) > 0.01) warnings.push(`Arabic text "${t}" has letter-spacing ${cs.letterSpacing} — breaks letter joining; use weight/size instead`);
        if (cs.fontStyle !== 'normal') warnings.push(`Arabic text "${t}" is ${cs.fontStyle} — browsers fake-slant Arabic; remove it`);
        if (parseFloat(cs.lineHeight) && parseFloat(cs.lineHeight) / fs < 1.12) warnings.push(`Arabic text "${t}" line-height ${(parseFloat(cs.lineHeight) / fs).toFixed(2)} is too tight — dots and descenders collide (headlines ≥1.15, body ≥1.55)`);
      }
      if (!closestAttr(el, 'data-contrast-ignore', canvas)) {
        let fg = parseRGBA(cs.color); if (!fg) continue;
        let alpha = fg.a; for (let e = el; e && e !== canvas.parentElement; e = e.parentElement) alpha *= Number(getComputedStyle(e).opacity);
        let bg = null, unknown = false;
        for (let e = el; e && e !== canvas.parentElement; e = e.parentElement) {
          const ec = getComputedStyle(e);
          if (ec.backgroundImage !== 'none' || ec.backdropFilter && ec.backdropFilter !== 'none') { unknown = true; break; }
          const c = parseRGBA(ec.backgroundColor);
          if (c && c.a > 0.95) { bg = c; break; }
          if (c && c.a > 0.05) { unknown = true; break; }
        }
        // anything positioned underneath (photos, shapes) makes the background unknowable
        if (!unknown && bg) {
          const r = el.getBoundingClientRect();
          const stack = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          const under = stack.slice(stack.indexOf(el) + 1);
          for (const u of under) {
            if (u === canvas) break;
            if (u.contains(el)) continue;   // ancestors are already covered by the walk above
            if (u.tagName === 'IMG' || u.tagName === 'svg' || u.closest('svg') || getComputedStyle(u).backgroundImage !== 'none' || (parseRGBA(getComputedStyle(u).backgroundColor) || { a: 0 }).a > 0.05) { unknown = true; break; }
          }
        }
        if (!unknown && bg) {
          const eff = blend(fg, bg, Math.min(1, alpha));
          const cRatio = ratio(eff, bg);
          const need = fs >= 40 * scaleFactor || (fs >= 30 * scaleFactor && Number(cs.fontWeight) >= 600) ? 3 : 4.5;
          if (cRatio < need) warnings.push(`text "${t}" contrast ${cRatio.toFixed(2)}:1 on its background (needs ${need}:1)`);
        }
      }
    }

    // images
    for (const img of canvas.querySelectorAll('img')) {
      if (!img.complete || img.naturalWidth === 0) warnings.push(`image failed to load: ${img.getAttribute('src')}`);
    }
    const ph = canvas.querySelectorAll('.photo-placeholder').length;
    if (ph) warnings.push(`${ph} photo placeholder(s) still in the design — replace with a real image or remove`);
    // key elements (logo, product) inside safe zone
    if (safe) for (const k of canvas.querySelectorAll('[data-key]')) {
      const r = k.getBoundingClientRect();
      if (r.left < safe.left - 1 || r.right > safe.right + 1 || r.top < safe.top - 1 || r.bottom > safe.bottom + 1)
        warnings.push(`key element "${k.dataset.key}" is outside the ${fmt} safe zone`);
    }

    return {
      index: index + 1, name: canvas.dataset.name || null, format: fmt,
      width: Math.round(cr.width), height: Math.round(cr.height),
      safe: s, ids, warnings, notes,
    };
  });
}

async function fontFallbacks(page) {
  const client = await page.context().newCDPSession(page);
  await client.send('DOM.enable'); await client.send('CSS.enable');
  const { root } = await client.send('DOM.getDocument', { depth: -1 });
  const { nodeIds } = await client.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-asd-id]' });
  const out = {};
  for (const nodeId of nodeIds) {
    const attrs = (await client.send('DOM.getAttributes', { nodeId })).attributes;
    const id = attrs[attrs.indexOf('data-asd-id') + 1];
    const { fonts } = await client.send('CSS.getPlatformFontsForNode', { nodeId });
    const sys = fonts.filter((f) => !f.isCustomFont && f.glyphCount > 0 && !/emoji/i.test(f.familyName));
    if (sys.length) out[id] = sys.map((f) => `${f.familyName} (${f.glyphCount} glyphs)`).join(', ');
  }
  await client.detach();
  return out;
}

async function main() {
  let args;
  try { args = parseArgs(process.argv.slice(2)); } catch (e) { console.error(`Error: ${e.message}`); process.exit(2); }
  if (args.help || !args.target) {
    console.log('Usage: node render.mjs design.html [--out-dir out] [--sheet] [--debug] [--jpg] [--quality 92] [--scale 1] [--only 1,3]');
    process.exit(args.help ? 0 : 2);
  }
  if (!existsSync(args.target)) { console.error(`Error: ${args.target} not found`); process.exit(2); }
  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files', '--font-render-hinting=none'] });
  const base = path.basename(args.target, path.extname(args.target));
  mkdirSync(args.outDir, { recursive: true });
  const ext = args.jpg ? 'jpg' : 'png';
  let warned = false;
  try {
    const context = await browser.newContext({ viewport: { width: 2000, height: 2000 }, deviceScaleFactor: args.scale });
    const page = await context.newPage();
    const failed = [];
    page.on('requestfailed', (r) => failed.push(`${r.url().split('/').slice(-2).join('/')} (${r.failure()?.errorText})`));
    page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.url().split('/').slice(-2).join('/')} (HTTP ${r.status()})`); });
    await page.goto(pathToFileURL(path.resolve(args.target)).href, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { document.body.offsetHeight; await document.fonts.ready; });
    // make the viewport wider than the widest canvas so nothing is laid out or captured clipped
    const maxW = await page.evaluate(() => Math.max(0, ...[...document.querySelectorAll('.canvas')].map((c) => c.getBoundingClientRect().width)));
    if (maxW + 200 > 2000) {
      await page.setViewportSize({ width: Math.ceil(maxW + 200), height: 2000 });
      await page.evaluate(async () => { document.body.offsetHeight; await document.fonts.ready; });
    }
    await page.waitForTimeout(150);
    const fontErrors = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'error').map((f) => f.family));

    const report = await page.evaluate(analyse, SAFE);
    if (!report.length) { console.error('Error: no <section class="canvas"> found'); process.exit(2); }
    const fb = await fontFallbacks(page);

    if (failed.length) { warned = true; console.warn(`warning: failed to load: ${[...new Set(failed)].join('; ')}`); }
    if (fontErrors.length) { warned = true; console.warn(`warning: web fonts failed to load: ${[...new Set(fontErrors)].join(', ')}`); }

    const handles = await page.$$('.canvas');
    const written = [];
    for (const c of report) {
      if (args.only && !args.only.includes(c.index)) continue;
      const suffix = report.length === 1 ? '' : `-${String(c.index).padStart(2, '0')}${c.name ? '-' + c.name : ''}`;
      const out = path.join(args.outDir, `${base}${suffix}.${ext}`);
      await handles[c.index - 1].screenshot({ path: out, type: args.jpg ? 'jpeg' : 'png', ...(args.jpg ? { quality: args.quality } : {}) });
      written.push(out);
      const ws = [...c.warnings];
      for (const { id, text } of c.ids) if (fb[id]) ws.push(`text "${text}" was drawn with system font ${fb[id]} — missing glyphs or the font-family is not in kit/fonts`);
      console.log(`Saved: ${out}  (${c.width * args.scale}x${c.height * args.scale}${c.format ? ', ' + c.format : ''})`);
      for (const w of [...new Set(ws)]) { warned = true; console.warn(`  warning: ${w}`); }
      for (const n of [...new Set(c.notes)]) console.log(`  note: ${n}`);

      if (args.debug) {
        await page.evaluate(({ i, safe }) => {
          const canvas = document.querySelectorAll('.canvas')[i];
          const layer = document.createElement('div');
          layer.id = 'asd-debug';
          layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:9999';
          if (safe) {
            const z = document.createElement('div');
            z.style.cssText = `position:absolute;top:${safe[0]}px;right:${safe[1]}px;bottom:${safe[2]}px;left:${safe[3]}px;outline:3px dashed #ff2d55;box-shadow:0 0 0 9999px rgba(255,45,85,.18)`;
            layer.appendChild(z);
          }
          const cr = canvas.getBoundingClientRect();
          for (const el of canvas.querySelectorAll('[data-asd-id]')) {
            const r = el.getBoundingClientRect();
            const b = document.createElement('div');
            b.style.cssText = `position:absolute;left:${r.left - cr.left}px;top:${r.top - cr.top}px;width:${r.width}px;height:${r.height}px;outline:2px solid rgba(0,160,255,.85)`;
            layer.appendChild(b);
          }
          canvas.appendChild(layer);
        }, { i: c.index - 1, safe: c.safe });
        const dbg = path.join(args.outDir, `${base}${suffix}-debug.png`);
        await handles[c.index - 1].screenshot({ path: dbg });
        await page.evaluate(() => document.getElementById('asd-debug')?.remove());
        console.log(`Saved: ${dbg}`);
      }
    }

    if (args.sheet && written.length > 1) {
      const sheet = path.join(args.outDir, `${base}-sheet.png`);
      const thumbs = written.map((f, i) => `<figure><img src="${pathToFileURL(path.resolve(f)).href}"><figcaption>${i + 1}</figcaption></figure>`).join('');
      const html = `<!doctype html><html dir="ltr"><body style="margin:0;background:#1f1f1f;font:600 22px sans-serif;color:#bbb">
        <div style="display:flex;flex-wrap:wrap;gap:28px;padding:36px;width:${Math.min(written.length, 5) * 388 + 36}px">${thumbs}</div>
        <style>figure{margin:0;width:360px}img{width:360px;display:block;border-radius:6px}figcaption{text-align:center;padding-top:8px}</style></body></html>`;
      const tmp = path.join(args.outDir, `.${base}-sheet.html`);
      writeFileSync(tmp, html);
      const p2 = await context.newPage();
      await p2.setViewportSize({ width: Math.min(written.length, 5) * 388 + 72, height: 600 });
      await p2.goto(pathToFileURL(path.resolve(tmp)).href, { waitUntil: 'networkidle' });
      await p2.screenshot({ path: sheet, fullPage: true });
      await p2.close();
      unlinkSync(tmp);
      console.log(`Saved: ${sheet}  (contact sheet)`);
    }
    await context.close();
  } finally {
    await browser.close();
  }
  console.log(warned ? 'QA: warnings above — fix them, re-render, then look at every image.' : 'QA: no automatic warnings. Now look at every image yourself.');
  process.exit(warned ? 3 : 0);
}

main().catch((e) => { console.error(`Error: ${e.message}`); process.exit(1); });
