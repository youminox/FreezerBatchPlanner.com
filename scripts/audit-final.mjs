#!/usr/bin/env node
/**
 * Final Full-Site SEO & Technical Audit for FreezerBatchPlanner.com
 * Verifies:
 * - 50 completed transactional + 1,500 completed informational = 1,550 total (0 pending)
 * - Word counts: >= 1,100 transactional, >= 850 informational
 * - Exactly 50 transactional .webp images strictly < 100 KB (and > 4 KB) + 50 unique entries in data/used-image-prompts.json
 * - Strictly 0 images on all 1,500 informational articles
 * - 0 banned AI clichés, 0 orphan pages, valid Amazon tags (freezerbatchplanner-20 / -21), ads.txt & GSC verification
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_BYTES = 100 * 1024;

const BANNED = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned",
  "in conclusion",
  "game-changer",
  "look no further",
  "unlock the potential",
];

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

// Static compliance checks
const adsTxt = path.join(ROOT, "public", "ads.txt");
if (!fs.existsSync(adsTxt) || !fs.readFileSync(adsTxt, "utf8").includes("pub-1070738569472471")) {
  errors.push("Missing or invalid public/ads.txt");
}
const gscFile = path.join(ROOT, "public", "google07464c8c60a81e7a.html");
if (!fs.existsSync(gscFile) || !fs.readFileSync(gscFile, "utf8").includes("google07464c8c60a81e7a.html")) {
  errors.push("Missing or invalid public/google07464c8c60a81e7a.html");
}
const amazonLib = fs.readFileSync(path.join(ROOT, "src", "lib", "amazon.ts"), "utf8");
if (!amazonLib.includes("freezerbatchplanner-20") || !amazonLib.includes("freezerbatchplanner-21")) {
  errors.push("Missing freezerbatchplanner-20 or freezerbatchplanner-21 in src/lib/amazon.ts");
}

let txDone = 0;
let infoDone = 0;
let minTxWords = Infinity;
let maxTxWords = 0;
let minInfoWords = Infinity;
let maxInfoWords = 0;
let maxImageBytes = 0;

const inDegree = new Map(plan.map((p) => [p.slug, 0]));

for (const item of plan) {
  if (item.status !== "completed") {
    errors.push(`Not completed: ${item.slug} (${item.status})`);
    continue;
  }

  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(artPath)) {
    errors.push(`Missing article JSON: ${item.slug}`);
    continue;
  }

  const raw = fs.readFileSync(artPath, "utf8");
  const lower = raw.toLowerCase();
  for (const b of BANNED) {
    if (lower.includes(b)) errors.push(`Banned phrase "${b}" in ${item.slug}`);
  }
  const art = JSON.parse(raw);

  for (const rel of art.relatedClusterSlugs || []) {
    if (inDegree.has(rel)) inDegree.set(rel, inDegree.get(rel) + 1);
  }

  if (item.type === "transactional") {
    txDone++;
    minTxWords = Math.min(minTxWords, art.wordCount);
    maxTxWords = Math.max(maxTxWords, art.wordCount);
    if (art.wordCount < 1100) errors.push(`Transactional < 1100 words: ${item.slug} (${art.wordCount})`);

    const imgPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (!fs.existsSync(imgPath)) {
      errors.push(`Missing transactional image: ${imgPath}`);
    } else {
      const sz = fs.statSync(imgPath).size;
      maxImageBytes = Math.max(maxImageBytes, sz);
      if (sz >= MAX_BYTES || sz < 4096) {
        errors.push(`Invalid image size (${sz} bytes): ${imgPath}`);
      }
    }
  } else {
    infoDone++;
    minInfoWords = Math.min(minInfoWords, art.wordCount);
    maxInfoWords = Math.max(maxInfoWords, art.wordCount);
    if (art.wordCount < 850) errors.push(`Informational < 850 words: ${item.slug} (${art.wordCount})`);
    if (art.imagePath !== null || art.requiresImage !== false) {
      errors.push(`Informational MUST NOT have image: ${item.slug}`);
    }
    const illegalImg = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (fs.existsSync(illegalImg)) {
      errors.push(`Illegal image found for informational article: ${illegalImg}`);
    }
  }
}

const webpFiles = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
if (webpFiles.length !== 50) {
  errors.push(`Expected exactly 50 .webp files in public/images/articles, found ${webpFiles.length}`);
}

const usedPrompts = fs.existsSync(USED_PROMPTS_PATH)
  ? JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"))
  : [];
const uniqueSigs = new Set(usedPrompts.map((u) => u.signature));
if (usedPrompts.length !== 50 || uniqueSigs.size !== 50) {
  errors.push(`Expected 50 unique entries in data/used-image-prompts.json, found ${usedPrompts.length} (${uniqueSigs.size} unique)`);
}

let orphans = 0;
for (const [slug, deg] of inDegree.entries()) {
  if (deg === 0) {
    orphans++;
    errors.push(`Orphan page: ${slug}`);
  }
}

if (txDone !== 50) errors.push(`Expected 50 completed transactional, found ${txDone}`);
if (infoDone !== 1500) errors.push(`Expected 1500 completed informational, found ${infoDone}`);

console.log("=== FINAL FULL-SITE AUDIT ===");
console.log(`Transactional: ${txDone}/50 (words: ${minTxWords}–${maxTxWords})`);
console.log(`Informational: ${infoDone}/1500 (words: ${minInfoWords}–${maxInfoWords})`);
console.log(`WebP Images: ${webpFiles.length}/50 (max size: ${(maxImageBytes / 1024).toFixed(1)} KB < 100 KB)`);
console.log(`Unique Image Prompts Logged: ${uniqueSigs.size}/50`);
console.log(`Orphan Pages: ${orphans}`);

if (errors.length > 0) {
  console.error(`AUDIT FAILED (${errors.length} issues):`);
  console.error(errors.slice(0, 25).join("\n"));
  process.exit(1);
}
console.log("AUDIT PASSED 100%!");
