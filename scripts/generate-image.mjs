#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for FreezerBatchPlanner.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `freezerbatchplanner-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * compresses via `sharp` to strictly < 100 KB, and enforces zero visual similarity via data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/freezerbatchplanner-images";
const TOKEN = "fbp-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level shot looking into an organized family home freezer",
  "50mm natural depth-of-field close-up highlighting lid gaskets, rims, and clean meal stacks",
  "three-quarter editorial countertop angle showing neatly portioned family meal batches",
  "overhead flat-lay perspective emphasizing edge-to-edge modular container alignment",
  "low-angle kitchen perspective highlighting vertical stacking clearance inside a freezer bay",
  "40mm candid family meal-prep view beside an open stainless steel refrigerator-freezer",
  "diagonal macro detail focusing on silicone tray walls, broth bricks, and airtight bag seals",
  "symmetrical straight-on view of neatly filed flat-frozen meal pouches in clear bins",
];

const LIGHTINGS = [
  "soft diffused morning daylight streaming through a bright kitchen window",
  "crisp neutral 5000K recessed kitchen ceiling LED illumination",
  "warm late-afternoon natural sun casting soft realistic kitchen shadows",
  "bright overcast daylight across light stone countertops and clean tile",
  "clean diffused interior pantry lighting with balanced highlights and zero glare",
  "warm 3500K under-cabinet kitchen accent lighting illuminating clear glass and silicone",
];

const SETTINGS = [
  "bright American suburban family kitchen with quartz island and white shaker cabinets",
  "compact city apartment kitchen beside a stainless steel fridge-freezer and butcher-block counter",
  "organized walk-in utility pantry with a clean upright freezer and porcelain floor tiles",
  "modern open-plan family kitchen with light oak flooring and matte sage cabinetry",
  "sunlit breakfast nook counter set up for Sunday multi-day family batch cooking",
  "renovated condo kitchen with brushed nickel pulls and honed marble worktop",
  "clean residential laundry-pantry alcove housing a white family chest freezer",
];

const PALETTES = [
  "crystal-clear borosilicate glass, muted teal silicone seals, rich tomato stew, warm oak counter",
  "frosted translucent platinum silicone, slate charcoal trays, golden chicken broth, crisp white quartz",
  "brushed stainless steel containers, deep amber chili, soft cream tile, matte black hardware",
  "clear BPA-free Tritan boxes, vibrant basil pesto green, warm alabaster wall, light ash wood",
  "cool white epoxy wire baskets, translucent frost-safe bins, soft slate blue accents, clean stone",
  "soft sage and gray silicone molds, hearty lentil curry tones, bright white shaker trim",
];

const ACTIONS = [
  "stacked cleanly three tiers high with visible airflow clearance along the rear wall",
  "arranged in an exact edge-to-edge grid ready to slide straight into a bottom freezer drawer",
  "freshly portioned and cooling evenly on a stainless rack before entering the freezer",
  "filed upright like library books inside a clear divided freezer organizer bin",
  "popped neatly out of silicone portion molds into crisp rectangular meal bricks",
  "lined up beside a kitchen tape measure showing practical family batch dimensions",
];

let usedCache = null;
let usedSigSet = null;

export function loadUsedPrompts() {
  if (usedCache) return usedCache;
  if (!fs.existsSync(USED_PROMPTS_PATH)) {
    usedCache = [];
    usedSigSet = new Set();
    return usedCache;
  }
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    usedCache = Array.isArray(raw) ? raw : [];
    usedSigSet = new Set(usedCache.map((u) => u.signature));
    return usedCache;
  } catch {
    usedCache = [];
    usedSigSet = new Set();
    return usedCache;
  }
}

export function saveUsedPrompts() {
  if (!usedCache) return;
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(usedCache, null, 2) + "\n");
}

function pickUniqueCombo(item) {
  loadUsedPrompts();
  for (let offset = 0; offset < 500; offset++) {
    const idx = item.id * 7 + offset * 13;
    const cameraAngle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx + 2) % LIGHTINGS.length];
    const setting = SETTINGS[(idx + 5) % SETTINGS.length];
    const palette = PALETTES[(idx + 1) % PALETTES.length];
    const action = ACTIONS[(idx + 3) % ACTIONS.length];
    const signature = `${idx % CAMERA_ANGLES.length}|${(idx + 2) % LIGHTINGS.length}|${(idx + 5) % SETTINGS.length}|${(idx + 1) % PALETTES.length}|${(idx + 3) % ACTIONS.length}`;
    if (!usedSigSet.has(signature)) {
      return { cameraAngle, lighting, setting, palette, action, signature };
    }
  }
  return {
    cameraAngle: CAMERA_ANGLES[item.id % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[item.id % LIGHTINGS.length],
    setting: SETTINGS[item.id % SETTINGS.length],
    palette: PALETTES[item.id % PALETTES.length],
    action: ACTIONS[item.id % ACTIONS.length],
    signature: `fallback-${item.id}-${item.slug}`,
  };
}

async function compressUnder100KB(rawBuffer, outPath) {
  const widths = [960, 840, 760];
  const qualities = [76, 68, 60, 52, 44, 36];

  for (const w of widths) {
    const h = Math.round((w * 2) / 3);
    for (const q of qualities) {
      const buf = await sharp(rawBuffer)
        .resize(w, h, { fit: "cover", position: "centre" })
        .webp({ quality: q, effort: 5 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outPath, buf);
        return { bytes: buf.length, width: w, height: h, quality: q };
      }
    }
  }
  // Final fallback
  const fallback = await sharp(rawBuffer)
    .resize(720, 480, { fit: "cover" })
    .webp({ quality: 28, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, fallback);
  return { bytes: fallback.length, width: 720, height: 480, quality: 28 };
}

export async function generateImageForItem(item) {
  // HARD GUARD: Never call image API for informational articles
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`FORBIDDEN: Image API called for non-transactional item ${item.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  loadUsedPrompts();

  // Resumable skip if already generated & valid < 100 KB
  if (fs.existsSync(outPath)) {
    const existingBytes = fs.statSync(outPath).size;
    if (existingBytes > 4096 && existingBytes < MAX_BYTES) {
      const alreadyLogged = usedCache.some((u) => u.slug === item.slug);
      if (alreadyLogged) {
        return {
          imagePath: `/images/articles/${item.slug}.webp`,
          bytes: existingBytes,
          skipped: true,
        };
      }
    }
  }

  const combo = pickUniqueCombo(item);
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const prompt = `${subject}, ${combo.action}, inside a ${combo.setting}. Camera: ${combo.cameraAngle}. Lighting: ${combo.lighting}. Color palette: ${combo.palette}`;

  let lastErr = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-fbp-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || !data.b64_json) {
        throw new Error(`Image API error (HTTP ${res.status}): ${data.error || "no b64_json"}`);
      }

      const rawBuf = Buffer.from(data.b64_json, "base64");
      const meta = await compressUnder100KB(rawBuf, outPath);
      if (meta.bytes >= MAX_BYTES) {
        throw new Error(`Image ${item.slug}.webp still >= 100 KB (${meta.bytes} bytes)`);
      }

      usedSigSet.add(combo.signature);
      usedCache.push({
        id: item.id,
        slug: item.slug,
        subject,
        action: combo.action,
        setting: combo.setting,
        lighting: combo.lighting,
        palette: combo.palette,
        cameraAngle: combo.cameraAngle,
        signature: combo.signature,
        bytes: meta.bytes,
        createdAt: new Date().toISOString(),
      });

      return {
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: meta.bytes,
        skipped: false,
      };
    } catch (err) {
      lastErr = err;
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
  throw lastErr;
}
