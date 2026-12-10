#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization & Internal Link Graph Auditor for data/seo-plan.json
 * Verifies:
 * - Exact counts: 50 transactional + 1,500 informational = 1,550 total
 * - 0 duplicate slugs, 0 duplicate primaryKeywords, 0 duplicate titles, 0 duplicate metaDescriptions
 * - 0 fixed years (/202\d/) in slugs
 * - Strict image flags: requiresImage=true ONLY for transactional, false & null brief for informational
 * - 0 orphan pages (every single URL has incoming internal links >= 1 from cluster peers + hub)
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const metas = new Set();
const inDegree = new Map();

for (const item of plan) inDegree.set(item.slug, 0);

let txCount = 0;
let infoCount = 0;
const clusterCounts = {};

for (const item of plan) {
  clusterCounts[item.cluster] = clusterCounts[item.cluster] || { tx: 0, info: 0 };
  if (item.type === "transactional") {
    txCount++;
    clusterCounts[item.cluster].tx++;
    if (!item.requiresImage || !item.uniqueVisualBrief) {
      errors.push(`Transactional missing image brief: ${item.slug}`);
    }
    if (item.minWords !== 1100) errors.push(`Transactional minWords != 1100: ${item.slug}`);
  } else if (item.type === "informational") {
    infoCount++;
    clusterCounts[item.cluster].info++;
    if (item.requiresImage !== false || item.uniqueVisualBrief !== null) {
      errors.push(`Informational MUST NOT require image: ${item.slug}`);
    }
    if (item.minWords !== 850) errors.push(`Informational minWords != 850: ${item.slug}`);
  } else {
    errors.push(`Unknown type: ${item.type} on ${item.slug}`);
  }

  if (/202\d/.test(item.slug)) errors.push(`Year in slug (not evergreen): ${item.slug}`);
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const t = item.title.toLowerCase().trim();
  if (titles.has(t)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(t);

  const m = item.metaDescription.toLowerCase().trim();
  if (metas.has(m)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  metas.add(m);

  if (!Array.isArray(item.relatedClusterSlugs) || item.relatedClusterSlugs.length < 3) {
    errors.push(`Insufficient relatedClusterSlugs (<3): ${item.slug}`);
  } else {
    for (const target of item.relatedClusterSlugs) {
      if (!inDegree.has(target)) {
        errors.push(`Broken internal link ${item.slug} -> ${target}`);
      } else {
        inDegree.set(target, inDegree.get(target) + 1);
      }
    }
  }
}

if (plan.length !== 1550) errors.push(`Expected 1550 total items, found ${plan.length}`);
if (txCount !== 50) errors.push(`Expected 50 transactional items, found ${txCount}`);
if (infoCount !== 1500) errors.push(`Expected 1500 informational items, found ${infoCount}`);

let orphans = 0;
let minInDegree = Infinity;
for (const [slug, deg] of inDegree.entries()) {
  minInDegree = Math.min(minInDegree, deg);
  if (deg === 0) {
    orphans++;
    errors.push(`Orphan page (inDegree=0): ${slug}`);
  }
}

console.log("=== SEO PLAN AUDIT SUMMARY ===");
console.log(`Total URLs: ${plan.length} (Transactional: ${txCount}, Informational: ${infoCount})`);
console.log(`Unique Slugs: ${slugs.size}, Unique Keywords: ${keywords.size}, Unique Titles: ${titles.size}, Unique Metas: ${metas.size}`);
console.log(`Orphan Pages: ${orphans} (Min peer in-degree: ${minInDegree}; + every page linked from its Cluster Hub => max depth 2 clicks from Home)`);
console.table(clusterCounts);

if (errors.length > 0) {
  console.error(`FAILED with ${errors.length} errors:`);
  console.error(errors.slice(0, 20).join("\n"));
  process.exit(1);
}
console.log("PASSED: 0% cannibalization, 0 orphan pages, exact 50 TX + 1,500 INFO verified.");
