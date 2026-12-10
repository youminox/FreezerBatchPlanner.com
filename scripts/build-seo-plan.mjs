#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for FreezerBatchPlanner.com
 * - Exactly 50 transactional articles (requiresImage: true, minWords: 1100, targetWords: "1200-1800")
 * - Exactly 1,500 informational articles (requiresImage: false, minWords: 850, targetWords: "900-1300")
 * - 8 semantic clusters, 0% keyword cannibalization, evergreen slugs (no years), 0 orphan pages
 * - Written as a valid compact JSON array (1 line per object)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function fitLength(str, minLen, maxLen, suffixPool) {
  let s = str.trim().replace(/\s+/g, " ");
  if (s.length > maxLen) {
    s = s.slice(0, maxLen).replace(/\s+\S*$/, "").replace(/[,:;—–-]+$/, "").trim();
  }
  let i = 0;
  while (s.length < minLen && i < suffixPool.length) {
    const candidate = `${s}${suffixPool[i]}`;
    if (candidate.length <= maxLen) s = candidate;
    i++;
  }
  return s;
}

// ============================================================================
// 1. EXACTLY 50 TRANSACTIONAL ARTICLES (6+10+9+9+8+3+3+2 = 50)
// ============================================================================
const TRANSACTIONAL_SEEDS = [
  // Cluster 1: freezer-drawer-capacity (6)
  {
    cluster: "freezer-drawer-capacity",
    slug: "best-french-door-freezer-drawer-divider-bins",
    primaryKeyword: "best french door freezer drawer divider bins",
    title: "Best French-Door Freezer Drawer Divider Bins Tested",
    metaDescription: "Compare the best French-door freezer drawer divider bins by exact outer width, vertical bag support, and cold durability to maximize family batch space.",
    amazonProductFocus: "French-door freezer drawer divider bins",
    uniqueVisualBrief: "Open bottom pull-out French-door freezer drawer neatly sectioned with adjustable clear divider bins holding flat meal bags and rectangular containers",
    secondaryKeywords: ["french door freezer organizer", "bottom freezer drawer dividers", "vertical freezer bag bins", "pull out freezer basket organizer"],
  },
  {
    cluster: "freezer-drawer-capacity",
    slug: "best-stackable-chest-freezer-wire-organizer-baskets",
    primaryKeyword: "best stackable chest freezer wire organizer baskets",
    title: "Best Stackable Chest Freezer Wire Organizer Baskets",
    metaDescription: "Review the top stackable wire baskets for 5, 7, and 14 cu ft chest freezers with fold-down handles, load ratings, and airflow spacing for family meal prep.",
    amazonProductFocus: "stackable chest freezer wire baskets",
    uniqueVisualBrief: "Deep white chest freezer open from above showing color-coded coated steel wire organizer baskets stacked cleanly with labeled batch-cooked meal containers",
    secondaryKeywords: ["chest freezer organizer bins", "7 cu ft chest freezer baskets", "stackable deep freezer bins", "wire freezer baskets"],
  },
  {
    cluster: "freezer-drawer-capacity",
    slug: "best-side-by-side-narrow-freezer-shelf-bins",
    primaryKeyword: "best side by side narrow freezer shelf bins",
    title: "Best Side-by-Side Narrow Freezer Shelf Bins Reviewed",
    metaDescription: "Find slim 4-to-6-inch clear freezer bins engineered for narrow side-by-side shelves so back-row batch meals slide out smoothly without toppling.",
    amazonProductFocus: "narrow side-by-side freezer shelf bins",
    uniqueVisualBrief: "Open side-by-side narrow freezer compartment outfitted with slim clear pull-out organizer bins lined up neatly on glass shelves",
    secondaryKeywords: ["narrow freezer bins", "side by side freezer organization", "slim pull out freezer trays", "clear freezer caddies"],
  },
  {
    cluster: "freezer-drawer-capacity",
    slug: "best-upright-deep-freezer-pull-out-storage-bins",
    primaryKeyword: "best upright deep freezer pull out storage bins",
    title: "Best Upright Deep Freezer Pull-Out Storage Bins",
    metaDescription: "Compare heavy-duty upright freezer bins by depth, cold-crack resistance, and handle grip so multi-day family meals stay visible on every shelf.",
    amazonProductFocus: "upright deep freezer pull-out bins",
    uniqueVisualBrief: "Tall upright deep freezer open in a bright utility pantry showing matched clear storage bins arranged by meal category across four shelves",
    secondaryKeywords: ["upright freezer organizer bins", "deep freezer shelf baskets", "stand up freezer containers", "upright freezer zones"],
  },
  {
    cluster: "freezer-drawer-capacity",
    slug: "youcopia-freezeup-vs-mdesign-freezer-bins",
    primaryKeyword: "youcopia freezeup vs mdesign freezer bins",
    title: "YouCopia FreezeUp vs mDesign Freezer Bins Compared",
    metaDescription: "Head-to-head comparison of YouCopia FreezeUp adjustable divider bins vs mDesign clear freezer bins on drawer fit, bag filing, and cold rigidity.",
    amazonProductFocus: "YouCopia FreezeUp vs mDesign freezer bins",
    uniqueVisualBrief: "Side-by-side tabletop comparison on a bright quartz kitchen counter showing an adjustable-divider freezer bin next to a solid-wall clear freezer bin",
    secondaryKeywords: ["youcopia freezeup review", "mdesign freezer bin review", "best freezer bag file organizer", "adjustable freezer bin comparison"],
  },
  {
    cluster: "freezer-drawer-capacity",
    slug: "best-chest-freezer-organizer-bins-under-40",
    primaryKeyword: "best chest freezer organizer bins under 40",
    title: "Best Chest Freezer Organizer Bins Under $40 Tested",
    metaDescription: "Budget-tested chest freezer bins under $40 compared by load capacity, sub-zero plastic durability, and stacking geometry for family meal batches.",
    amazonProductFocus: "affordable chest freezer organizer bins under $40",
    uniqueVisualBrief: "Four affordable coated wire and heavy-duty BPA-free freezer baskets arranged beside a compact 5 cu ft chest freezer in a clean kitchen alcove",
    secondaryKeywords: ["cheap chest freezer bins", "budget deep freezer organizers", "affordable freezer baskets", "5 cu ft freezer bins"],
  },

  // Cluster 2: stackable-freezer-containers (10)
  {
    cluster: "stackable-freezer-containers",
    slug: "best-stackable-borosilicate-glass-freezer-containers",
    primaryKeyword: "best stackable borosilicate glass freezer containers",
    title: "Best Stackable Borosilicate Glass Freezer Containers",
    metaDescription: "Compare straight-walled borosilicate glass freezer containers on outer lid dimensions, thermal-shock safety, gasket seal, and 3-high stacking stability.",
    amazonProductFocus: "borosilicate glass stackable freezer containers",
    uniqueVisualBrief: "Neatly stacked rectangular borosilicate glass meal prep containers with locking lids filled with colorful soups and stews on a light wood countertop",
    secondaryKeywords: ["borosilicate glass freezer containers", "oven safe freezer containers", "glass meal prep containers for freezer", "straight wall glass containers"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "best-bpa-free-plastic-stackable-freezer-containers",
    primaryKeyword: "best bpa free plastic stackable freezer containers",
    title: "Best BPA-Free Plastic Stackable Freezer Containers",
    metaDescription: "Review shatterproof Tritan and polypropylene stackable freezer containers built for tight drawers, low lid-rim waste, and leakproof broth storage.",
    amazonProductFocus: "BPA-free plastic stackable freezer containers",
    uniqueVisualBrief: "Crystal-clear BPA-free rectangular freezer containers stacked three tiers high inside a bright modern freezer shelf showing clean modular alignment",
    secondaryKeywords: ["bpa free freezer containers", "tritan freezer meal prep boxes", "polypropylene freezer tubs", "lightweight stackable freezer boxes"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "best-16-oz-rectangular-freezer-meal-prep-containers",
    primaryKeyword: "best 16 oz rectangular freezer meal prep containers",
    title: "Best 16-oz Rectangular Freezer Meal Prep Containers",
    metaDescription: "Compare the top 16-oz single-portion rectangular freezer containers by exact outer footprint, headspace allowance, and side-by-side drawer efficiency.",
    amazonProductFocus: "16 oz rectangular freezer containers",
    uniqueVisualBrief: "Grid of ten 16-ounce rectangular single-serving meal prep containers portioned with chili, pasta, and curry ready for freezer stacking",
    secondaryKeywords: ["16 oz freezer containers", "2 cup freezer meal prep boxes", "single serving freezer containers", "compact rectangular meal boxes"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "best-32-oz-stackable-freezer-containers-for-soups",
    primaryKeyword: "best 32 oz stackable freezer containers for soups",
    title: "Best 32-oz Stackable Freezer Containers for Soups",
    metaDescription: "Tested 32-oz (4-cup) leakproof freezer containers for two-adult soup, stew, and curry batches—comparing silicone gaskets, expansion safety, and stack height.",
    amazonProductFocus: "32 oz leakproof soup freezer containers",
    uniqueVisualBrief: "Four-cup rectangular glass and Tritan soup containers with airtight silicone gasket lids filled with golden broth and hearty vegetable stew",
    secondaryKeywords: ["32 oz soup freezer containers", "4 cup freezer storage containers", "leakproof broth freezer boxes", "quart rectangular freezer containers"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "best-64-oz-family-casserole-freezer-containers",
    primaryKeyword: "best 64 oz family casserole freezer containers",
    title: "Best 64-oz Family Casserole Freezer Containers",
    metaDescription: "Compare 64-oz and 8x8 family-sized freezer-to-oven casserole dishes with tight lids for 4-to-6-person baked pasta, lasagna, and enchilada nights.",
    amazonProductFocus: "64 oz family casserole freezer containers",
    uniqueVisualBrief: "Two large 64-ounce rectangular glass casserole freezer dishes with snap-lock lids filled with baked ziti and layered lasagna on a kitchen island",
    secondaryKeywords: ["64 oz freezer containers", "family size freezer casserole dishes", "freezer to oven baking dishes with lids", "large batch meal containers"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "best-stainless-steel-freezer-safe-containers",
    primaryKeyword: "best stainless steel freezer safe containers",
    title: "Best Stainless Steel Freezer-Safe Meal Containers",
    metaDescription: "Evaluate plastic-free 304 stainless steel freezer containers for rapid heat transfer, zero stain retention, silicone seal tightness, and drawer stacking.",
    amazonProductFocus: "stainless steel freezer safe containers",
    uniqueVisualBrief: "Brushed 304 stainless steel rectangular freezer containers with translucent silicone lids stacked cleanly on a stainless and oak kitchen counter",
    secondaryKeywords: ["stainless steel freezer containers", "plastic free freezer storage", "metal meal prep containers freezer", "fast freeze steel food boxes"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "pyrex-snapware-vs-rubbermaid-brilliance-freezer",
    primaryKeyword: "pyrex snapware vs rubbermaid brilliance freezer",
    title: "Pyrex Snapware vs Rubbermaid Brilliance for Freezers",
    metaDescription: "Direct comparison of Pyrex Snapware Glass vs Rubbermaid Brilliance Tritan & Glass on outer footprint, lid durability at 0°F, and drawer capacity.",
    amazonProductFocus: "Pyrex Snapware vs Rubbermaid Brilliance",
    uniqueVisualBrief: "Side-by-side editorial comparison of two rectangular glass and Tritan locking freezer containers with lids open to show gasket geometry",
    secondaryKeywords: ["pyrex snapware freezer review", "rubbermaid brilliance freezer safe", "glass vs tritan freezer containers", "best locking lid freezer set"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "glass-vs-polypropylene-stackable-freezer-containers",
    primaryKeyword: "glass vs polypropylene stackable freezer containers",
    title: "Glass vs Polypropylene Stackable Freezer Containers",
    metaDescription: "Compare borosilicate glass vs BPA-free polypropylene freezer boxes on wall thickness, usable drawer volume, weight load, and thermal-shock safety.",
    amazonProductFocus: "glass vs polypropylene freezer containers",
    uniqueVisualBrief: "Two matched stacks on a kitchen table comparing thick-walled clear glass rectangular containers on the left and slim polypropylene boxes on the right",
    secondaryKeywords: ["glass vs plastic freezer containers", "best material for freezer meal prep", "polypropylene cold crack test", "borosilicate freezer weight"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "best-divided-compartment-freezer-meal-trays",
    primaryKeyword: "best divided compartment freezer meal trays",
    title: "Best Divided-Compartment Freezer Meal Prep Trays",
    metaDescription: "Compare 2- and 3-compartment stackable freezer trays for separating proteins, grains, and vegetables without soggy thawing or lid pop-offs.",
    amazonProductFocus: "divided compartment freezer meal trays",
    uniqueVisualBrief: "Two- and three-compartment rectangular freezer meal trays neatly portioned with braised chicken, roasted vegetables, and rice ready for snap lids",
    secondaryKeywords: ["3 compartment freezer containers", "divided glass freezer trays", "tv dinner style freezer meal boxes", "bento freezer meal containers"],
  },
  {
    cluster: "stackable-freezer-containers",
    slug: "best-stackable-freezer-containers-under-35",
    primaryKeyword: "best stackable freezer containers under 35",
    title: "Best Stackable Freezer Containers Under $35 Tested",
    metaDescription: "Top budget stackable freezer container sets under $35 tested for airtight gaskets, flat lid stacking, and sub-zero durability in family kitchens.",
    amazonProductFocus: "stackable freezer containers under $35",
    uniqueVisualBrief: "Complete 10-piece budget rectangular stackable meal prep container set arranged neatly in a compact kitchen freezer drawer",
    secondaryKeywords: ["affordable freezer containers", "budget stackable meal prep boxes", "best value freezer container set", "cheap airtight freezer boxes"],
  },

  // Cluster 3: silicone-freezing-trays (9)
  {
    cluster: "silicone-freezing-trays",
    slug: "best-1-cup-silicone-soup-freezing-trays-with-lids",
    primaryKeyword: "best 1 cup silicone soup freezing trays with lids",
    title: "Best 1-Cup Silicone Soup Freezing Trays With Lids",
    metaDescription: "Compare steel-rimmed 1-cup (8-oz) silicone freezing trays with snap lids for molding stackable soup, broth, and rice bricks without floppy spills.",
    amazonProductFocus: "1-cup silicone soup freezing trays with lids",
    uniqueVisualBrief: "Two teal and charcoal 1-cup silicone freezing trays with clear snap-on lids filled with rich tomato soup and golden chicken broth on a marble counter",
    secondaryKeywords: ["1 cup silicone freezer tray", "8 oz soup cube molds", "silicone broth freezing tray", "stackable silicone freezer molds"],
  },
  {
    cluster: "silicone-freezing-trays",
    slug: "best-2-cup-silicone-freezer-molds-for-stews-chili",
    primaryKeyword: "best 2 cup silicone freezer molds for stews chili",
    title: "Best 2-Cup Silicone Freezer Molds for Stews & Chili",
    metaDescription: "Review extra-large 2-cup (16-oz) silicone freezer molds that freeze hearty adult chili and curry blocks for high-density gallon-bag storage.",
    amazonProductFocus: "2-cup silicone chili and stew freezer molds",
    uniqueVisualBrief: "Extra-large 2-cup silicone freezer tray holding two thick frozen blocks of beef chili beside a reusable gallon freezer bag on a bright counter",
    secondaryKeywords: ["2 cup silicone freezer tray", "16 oz soup freezing molds", "large silicone meal prep blocks", "silicone chili brick tray"],
  },
  {
    cluster: "silicone-freezing-trays",
    slug: "best-half-cup-silicone-sauce-and-pesto-freezer-trays",
    primaryKeyword: "best half cup silicone sauce and pesto freezer trays",
    title: "Best Half-Cup Silicone Sauce & Pesto Freezer Trays",
    metaDescription: "Compare 1/2-cup (4-oz) silicone freezing trays for marinara, curry paste, pesto, and toddler portions—tested for easy pop-out and lid seal.",
    amazonProductFocus: "half-cup silicone sauce freezer trays",
    uniqueVisualBrief: "Six-well half-cup silicone freezer tray filled with vibrant basil pesto, red marinara sauce, and coconut curry cubes on a clean wooden board",
    secondaryKeywords: ["half cup silicone freezer mold", "4 oz sauce freezing tray", "pesto freezer cubes tray", "small portion silicone freezer"],
  },
  {
    cluster: "silicone-freezing-trays",
    slug: "best-baby-and-toddler-silicone-freezer-portion-trays",
    primaryKeyword: "best baby and toddler silicone freezer portion trays",
    title: "Best Baby & Toddler Silicone Freezer Portion Trays",
    metaDescription: "Evaluate 100% platinum food-grade silicone trays in 2-oz and 4-oz wells for purees, soft pasta, and toddler mini-meals with tight odor-blocking lids.",
    amazonProductFocus: "platinum silicone baby and toddler freezer trays",
    uniqueVisualBrief: "Soft pastel platinum silicone multi-well freezer tray filled with colorful vegetable purees and mini toddler portions on a sunlit kitchen counter",
    secondaryKeywords: ["baby food silicone freezer tray", "toddler portion freezer molds", "2 oz silicone freezer pods", "platinum silicone baby tray"],
  },
  {
    cluster: "silicone-freezing-trays",
    slug: "souper-cubes-vs-generic-silicone-freezer-trays",
    primaryKeyword: "souper cubes vs generic silicone freezer trays",
    title: "Souper Cubes vs Generic Silicone Freezer Trays",
    metaDescription: "Does the steel-reinforced rim matter? Compare Souper Cubes against budget generic silicone trays on spill resistance, lid warp, and odor retention.",
    amazonProductFocus: "Souper Cubes vs generic silicone freezer trays",
    uniqueVisualBrief: "Side-by-side kitchen counter comparison of a rigid steel-rimmed silicone soup tray next to a flexible rimless silicone tray holding broth",
    secondaryKeywords: ["souper cubes review", "souper cubes alternatives", "steel rim silicone freezer tray", "generic soup cube molds test"],
  },
  {
    cluster: "silicone-freezing-trays",
    slug: "best-silicone-lasagna-and-casserole-brick-molds",
    primaryKeyword: "best silicone lasagna and casserole brick molds",
    title: "Best Silicone Lasagna & Casserole Brick Molds",
    metaDescription: "Compare wide rectangular silicone loaf and bake-and-freeze molds designed for single- and two-person lasagna, enchilada, and shepherd's pie bricks.",
    amazonProductFocus: "rectangular silicone casserole and lasagna brick molds",
    uniqueVisualBrief: "Rectangular oven-safe silicone baking and freezing molds filled with layered lasagna bricks cooling on a stainless steel baking sheet",
    secondaryKeywords: ["silicone lasagna freezer mold", "oven to freezer silicone tray", "casserole brick freezing mold", "bake and freeze silicone pan"],
  },
  {
    cluster: "silicone-freezing-trays",
    slug: "best-2-tablespoon-silicone-broth-and-herb-cube-trays",
    primaryKeyword: "best 2 tablespoon silicone broth and herb cube trays",
    title: "Best 2-Tablespoon Silicone Broth & Herb Cube Trays",
    metaDescription: "Review 1-oz and 2-tbsp silicone trays for tomato paste, caramelized onions, ginger, and stock concentrates that save huge freezer space.",
    amazonProductFocus: "2-tablespoon silicone herb and concentrate trays",
    uniqueVisualBrief: "Compact 2-tablespoon silicone cube tray holding deep red tomato paste, green herb oil, and caramelized onion cubes ready to pop into a jar",
    secondaryKeywords: ["2 tbsp silicone freezer tray", "1 oz herb freezing cubes", "tomato paste freezer tray", "mini silicone concentrate molds"],
  },
  {
    cluster: "silicone-freezing-trays",
    slug: "best-multi-size-silicone-freezer-tray-starter-kits",
    primaryKeyword: "best multi size silicone freezer tray starter kits",
    title: "Best Multi-Size Silicone Freezer Tray Starter Kits",
    metaDescription: "Compare bundled 1/2-cup, 1-cup, and 2-cup silicone freezing tray kits so families can mold sauces, sides, and main stews in one coordinated stack.",
    amazonProductFocus: "multi-size silicone freezer tray starter bundle",
    uniqueVisualBrief: "Three matching stacked silicone freezing trays in half-cup, one-cup, and two-cup cavity sizes nested together with clear lids on a kitchen island",
    secondaryKeywords: ["silicone freezer tray bundle", "soup cube starter kit", "family silicone freezing set", "gift set silicone freezer trays"],
  },
  {
    cluster: "silicone-freezing-trays",
    slug: "best-oven-safe-silicone-freezer-trays-with-steel-rim",
    primaryKeyword: "best oven safe silicone freezer trays with steel rim",
    title: "Best Oven-Safe Silicone Freezer Trays (Steel Rim)",
    metaDescription: "Test 415°F oven-safe steel-rimmed silicone freezer trays that go straight from baking mini-meatloaves and egg bites to 0°F deep freezing.",
    amazonProductFocus: "oven-safe steel-rimmed silicone freezer trays",
    uniqueVisualBrief: "Steel-rimmed platinum silicone portion tray lifted cleanly off a baking sheet with baked egg bites and mini meatloaves cooling before freezing",
    secondaryKeywords: ["oven safe silicone freezer molds", "steel reinforced silicone tray", "bake and freeze portion trays", "high heat platinum silicone tray"],
  },

  // Cluster 4: reusable-freezer-bags (9)
  {
    cluster: "reusable-freezer-bags",
    slug: "best-platinum-silicone-reusable-gallon-freezer-bags",
    primaryKeyword: "best platinum silicone reusable gallon freezer bags",
    title: "Best Platinum Silicone Reusable Gallon Freezer Bags",
    metaDescription: "Compare heavy-duty platinum silicone gallon and half-gallon freezer bags on Pinch-Loc seal tightness, flat-stacking thickness, and dishwasher durability.",
    amazonProductFocus: "platinum silicone gallon reusable freezer bags",
    uniqueVisualBrief: "Translucent platinum silicone gallon and half-gallon freezer bags filled with frozen soup bricks and marinated chicken laid flat on a bright counter",
    secondaryKeywords: ["silicone gallon freezer bags", "platinum silicone reusable bags", "large reusable freezer pouches", "plastic free gallon freezer bags"],
  },
  {
    cluster: "reusable-freezer-bags",
    slug: "best-lay-flat-peva-reusable-quart-freezer-bags",
    primaryKeyword: "best lay flat peva reusable quart freezer bags",
    title: "Best Lay-Flat PEVA Reusable Quart Freezer Bags",
    metaDescription: "Review budget-friendly lay-flat PEVA quart freezer bags that freeze into uniform 0.75-inch slabs for vertical file-folder drawer organization.",
    amazonProductFocus: "lay-flat PEVA reusable quart freezer bags",
    uniqueVisualBrief: "Six color-coded lay-flat PEVA quart freezer bags frozen into crisp thin rectangular slabs filed upright inside a clear freezer bin",
    secondaryKeywords: ["peva reusable freezer bags", "lay flat quart freezer bags", "double zip reusable freezer bags", "thin flat freeze meal bags"],
  },
  {
    cluster: "reusable-freezer-bags",
    slug: "stasher-vs-ziploc-endurables-silicone-freezer-bags",
    primaryKeyword: "stasher vs ziploc endurables silicone freezer bags",
    title: "Stasher vs Ziploc Endurables Silicone Freezer Bags",
    metaDescription: "Compare Stasher vs Ziploc Endurables platinum silicone bags on seal ease, stand-up vs lay-flat volume, freezer-burn protection, and cost per bag.",
    amazonProductFocus: "Stasher vs Ziploc Endurables silicone bags",
    uniqueVisualBrief: "Side-by-side comparison of two thick translucent platinum silicone reusable freezer pouches filled with frozen berries and broth on a light stone counter",
    secondaryKeywords: ["stasher bag freezer review", "ziploc endurables review", "silicone freezer bag comparison", "best pinch lock silicone pouch"],
  },
  {
    cluster: "reusable-freezer-bags",
    slug: "best-stand-up-reusable-freezer-bags-for-soups",
    primaryKeyword: "best stand up reusable freezer bags for soups",
    title: "Best Stand-Up Reusable Freezer Bags for Soups",
    metaDescription: "Find gusseted stand-up reusable freezer bags that stay upright while ladling hot chili or broth without needing an extra hands-free bag holder.",
    amazonProductFocus: "gusseted stand-up reusable soup freezer bags",
    uniqueVisualBrief: "Three wide-bottom gusseted stand-up silicone freezer bags standing upright on a wooden kitchen counter being filled with hearty vegetable soup",
    secondaryKeywords: ["stand up silicone freezer bags", "gusseted reusable soup bags", "wide mouth reusable freezer pouch", "leakproof liquid freezer bags"],
  },
  {
    cluster: "reusable-freezer-bags",
    slug: "best-handheld-vacuum-sealer-reusable-freezer-bags",
    primaryKeyword: "best handheld vacuum sealer reusable freezer bags",
    title: "Best Handheld Vacuum Sealer & Reusable Freezer Bags",
    metaDescription: "Compare rechargeable handheld vacuum sealers with reusable valve freezer bags that remove 99% of air to prevent freezer burn and shrink bulk.",
    amazonProductFocus: "handheld vacuum sealer reusable freezer bag kit",
    uniqueVisualBrief: "Compact cordless handheld vacuum sealer removing air from a reusable valve freezer bag holding seasoned chicken breasts on a bright counter",
    secondaryKeywords: ["reusable vacuum freezer bags", "handheld vacuum sealer meal prep", "air valve freezer bags", "zero freezer burn vacuum kit"],
  },
  {
    cluster: "reusable-freezer-bags",
    slug: "best-bag-drying-racks-and-hands-free-bag-holders",
    primaryKeyword: "best bag drying racks and hands free bag holders",
    title: "Best Reusable Bag Drying Racks & Filling Holders",
    metaDescription: "Compare sturdy hands-free freezer bag stands for spill-free soup ladling and fast-drying racks that keep reusable PEVA and silicone bags mold-free.",
    amazonProductFocus: "reusable freezer bag drying rack and filling stand",
    uniqueVisualBrief: "Wooden and stainless steel bag drying rack holding freshly washed reusable freezer bags beside a hands-free clip stand on a sunlit counter",
    secondaryKeywords: ["reusable bag drying rack", "hands free freezer bag holder", "baggy rack clip meal prep", "silicone bag dryer stand"],
  },
  {
    cluster: "reusable-freezer-bags",
    slug: "best-dishwasher-safe-reusable-freezer-bags-bulk-pack",
    primaryKeyword: "best dishwasher safe reusable freezer bags bulk pack",
    title: "Best Dishwasher-Safe Reusable Freezer Bags (Bulk)",
    metaDescription: "Review 10-to-20-pack dishwasher-safe reusable freezer bag sets built for big Sunday batch-cooking sessions without hand-washing fatigue.",
    amazonProductFocus: "bulk pack dishwasher-safe reusable freezer bags",
    uniqueVisualBrief: "Large family bulk bundle of twelve crystal-clear reusable freezer bags in quart and gallon sizes stacked neatly beside a dishwasher rack",
    secondaryKeywords: ["bulk reusable freezer bags", "dishwasher safe silicone freezer bags", "family pack reusable freezer pouches", "high heat reusable bags"],
  },
  {
    cluster: "reusable-freezer-bags",
    slug: "reusable-silicone-bags-vs-vacuum-sealer-rolls",
    primaryKeyword: "reusable silicone bags vs vacuum sealer rolls",
    title: "Reusable Silicone Bags vs Vacuum Sealer Rolls",
    metaDescription: "Compare reusable silicone pouches against heat-sealed vacuum rolls on 5-year family cost, freezer drawer density, and 6-month freezer-burn protection.",
    amazonProductFocus: "reusable silicone bags vs vacuum sealer bags",
    uniqueVisualBrief: "Split tabletop view comparing thick reusable silicone meal pouches on the left with ultra-thin heat-sealed vacuum meal packs on the right",
    secondaryKeywords: ["silicone bags vs vacuum seal", "best long term freezer bags", "vacuum sealer cost vs reusable", "flat freeze comparison"],
  },
  {
    cluster: "reusable-freezer-bags",
    slug: "best-extra-large-2-gallon-reusable-freezer-bags",
    primaryKeyword: "best extra large 2 gallon reusable freezer bags",
    title: "Best Extra-Large 2-Gallon Reusable Freezer Bags",
    metaDescription: "Compare oversized 2-gallon reusable freezer bags built to hold 8 to 12 popped silicone soup bricks or whole family roast batches in chest freezers.",
    amazonProductFocus: "extra large 2-gallon reusable freezer bags",
    uniqueVisualBrief: "Oversized heavy-duty reusable 2-gallon freezer bag packed cleanly with eight rectangular frozen soup and curry bricks inside a chest freezer",
    secondaryKeywords: ["2 gallon reusable freezer bags", "jumbo silicone freezer bags", "master bag for frozen soup bricks", "extra large chest freezer bags"],
  },

  // Cluster 5: freezer-labels-inventory (8)
  {
    cluster: "freezer-labels-inventory",
    slug: "best-thermal-label-makers-for-freezer-containers",
    primaryKeyword: "best thermal label makers for freezer containers",
    title: "Best Thermal Label Makers for Freezer Containers",
    metaDescription: "Compare Bluetooth and keyboard thermal label makers with cold-proof laminated tape tested at 0°F (-18°C) on glass, plastic, and silicone bags.",
    amazonProductFocus: "cold-proof thermal freezer label maker",
    uniqueVisualBrief: "Compact modern wireless thermal label maker resting beside neatly organized glass freezer containers on a clean wooden kitchen counter",
    secondaryKeywords: ["freezer label maker", "cold resistant label printer", "bluetooth kitchen label maker", "laminated freezer tape printer"],
  },
  {
    cluster: "freezer-labels-inventory",
    slug: "best-dissolvable-freezer-food-rotation-labels",
    primaryKeyword: "best dissolvable freezer food rotation labels",
    title: "Best Dissolvable Freezer Food Rotation Labels",
    metaDescription: "Review 1x2 and 2x3 water-soluble freezer labels that stay stuck through months at 0°F and rinse off completely in 30 seconds of warm tap water.",
    amazonProductFocus: "dissolvable water-soluble freezer labels",
    uniqueVisualBrief: "Roll of clean blank kitchen food-prep stickers beside glass meal containers and a sink basin showing effortless residue-free rinsing",
    secondaryKeywords: ["dissolvable freezer labels", "wash off meal prep stickers", "water soluble food rotation labels", "no residue freezer tags"],
  },
  {
    cluster: "freezer-labels-inventory",
    slug: "best-removable-freezer-tape-and-cold-markers",
    primaryKeyword: "best removable freezer tape and cold markers",
    title: "Best Removable Freezer Tape & Sub-Zero Markers",
    metaDescription: "Compare low-tack painter-grade freezer tape rolls and permanent oil-based markers that adhere to frosted containers without smudging or peeling.",
    amazonProductFocus: "removable freezer tape and sub-zero markers",
    uniqueVisualBrief: "Dispenser with color-coded removable kitchen freezer tape rolls and fine-tip cold-proof markers next to stacked meal boxes",
    secondaryKeywords: ["freezer tape for containers", "cold proof kitchen markers", "removable freezer tape dispenser", "best tape for freezer bags"],
  },
  {
    cluster: "freezer-labels-inventory",
    slug: "brother-ptouch-laminated-vs-dissolvable-freezer-labels",
    primaryKeyword: "brother ptouch laminated vs dissolvable freezer labels",
    title: "Brother P-Touch Laminated vs Dissolvable Labels",
    metaDescription: "Compare Brother TZe laminated label tape vs dissolvable paper rotation labels on adhesion at -18°C, cost per meal, and dishwashing cleanup speed.",
    amazonProductFocus: "Brother P-Touch vs dissolvable freezer labels",
    uniqueVisualBrief: "Close-up comparison of a sleek label printer cartridge next to a bulk roll of dissolvable kitchen labels on a clean butcher-block countertop",
    secondaryKeywords: ["brother ptouch freezer tape test", "laminated vs dissolvable labels", "cheapest freezer labeling system", "best labels for reusable bags"],
  },
  {
    cluster: "freezer-labels-inventory",
    slug: "best-magnetic-dry-erase-freezer-inventory-boards",
    primaryKeyword: "best magnetic dry erase freezer inventory boards",
    title: "Best Magnetic Dry-Erase Freezer Inventory Boards",
    metaDescription: "Compare stain-proof magnetic fridge and chest-freezer inventory charts that track exact meal counts and freeze dates without opening the door.",
    amazonProductFocus: "magnetic dry-erase freezer inventory board",
    uniqueVisualBrief: "Clean framed magnetic inventory planner mounted on the side of a brushed stainless steel refrigerator with colorful fine-tip dry-erase markers",
    secondaryKeywords: ["magnetic freezer inventory list", "chest freezer dry erase chart", "fridge meal tracker board", "fifo freezer inventory sheet"],
  },
  {
    cluster: "freezer-labels-inventory",
    slug: "best-silicone-container-bands-and-reusable-tags",
    primaryKeyword: "best silicone container bands and reusable tags",
    title: "Best Reusable Silicone Labels & Container Bands",
    metaDescription: "Review zero-waste writable silicone bands and clip-on bin tags that stretch over glass boxes and freezer baskets for reusable FIFO batch tracking.",
    amazonProductFocus: "reusable silicone bands and freezer bin clip tags",
    uniqueVisualBrief: "Color-coded stretchy silicone bands and clip-on basket tags neatly organizing rows of clear freezer bins in a bright pantry",
    secondaryKeywords: ["reusable freezer bin labels", "silicone write on bands", "clip on freezer basket tags", "zero waste freezer labels"],
  },
  {
    cluster: "freezer-labels-inventory",
    slug: "best-color-coded-day-of-week-freezer-stickers",
    primaryKeyword: "best color coded day of week freezer stickers",
    title: "Best Color-Coded Freezer Rotation Sticker Kits",
    metaDescription: "Compare commercial-style color-coded FIFO freezer stickers for sorting family meals by cook month, protein type, or allergen-free dietary needs.",
    amazonProductFocus: "color-coded FIFO freezer rotation stickers",
    uniqueVisualBrief: "Seven vibrant color-coded kitchen sticker rolls housed in a compact countertop acrylic dispenser beside prepared family freezer containers",
    secondaryKeywords: ["color coded freezer labels", "fifo food rotation stickers", "allergen safe freezer labels", "month coded freezer stickers"],
  },
  {
    cluster: "freezer-labels-inventory",
    slug: "best-waterproof-cryogenic-labels-for-deep-freezers",
    primaryKeyword: "best waterproof cryogenic labels for deep freezers",
    title: "Best Waterproof Cryogenic Labels for Deep Freezers",
    metaDescription: "Evaluate ultra-low-temp synthetic labels rated down to -40°F for long-term chest freezer storage where standard paper stickers curl and fall off.",
    amazonProductFocus: "waterproof deep freezer cryogenic labels",
    uniqueVisualBrief: "Frost-covered deep chest freezer lid open with neatly arranged heavy-duty vacuum bags and synthetic weatherproof tags in crisp daylight",
    secondaryKeywords: ["deep freezer waterproof labels", "cryogenic food storage labels", "chest freezer stickers that stick", "sub zero adhesive labels"],
  },

  // Cluster 6: family-portion-distribution (3)
  {
    cluster: "family-portion-distribution",
    slug: "best-family-batch-cooking-container-bundles-for-4",
    primaryKeyword: "best family batch cooking container bundles for 4",
    title: "Best Family Batch Cooking Container Bundles (4+)",
    metaDescription: "Compare complete 18-to-30-piece glass and BPA-free container kits sized specifically so a family of 4 to 6 can freeze 14 days of dinners efficiently.",
    amazonProductFocus: "family of 4 batch cooking freezer container bundle",
    uniqueVisualBrief: "Complete family meal-prep spread on a dining table showing matching 64-oz casserole boxes, 32-oz soup containers, and 16-oz lunch tubs",
    secondaryKeywords: ["family of 4 freezer meal containers", "large batch cooking container set", "14 day freezer meal kit", "multi size family freezer set"],
  },
  {
    cluster: "family-portion-distribution",
    slug: "best-instant-pot-and-slow-cooker-to-freezer-sets",
    primaryKeyword: "best instant pot and slow cooker to freezer sets",
    title: "Best Instant Pot & Slow Cooker Freezer Prep Sets",
    metaDescription: "Match 6-quart and 8-quart cooker yields to exact container and silicone tray packs so zero leftover cups are stranded without a matching lid.",
    amazonProductFocus: "6-quart and 8-quart batch cooker freezer storage set",
    uniqueVisualBrief: "Stainless steel electric pressure cooker on a bright kitchen counter surrounded by five exact-fit rectangular glass freezer containers and a ladle",
    secondaryKeywords: ["instant pot freezer meal containers", "slow cooker dump bag kit", "6 quart batch freezer storage", "crockpot to freezer containers"],
  },
  {
    cluster: "family-portion-distribution",
    slug: "best-foil-casserole-pans-with-lids-for-freezer-meals",
    primaryKeyword: "best foil casserole pans with lids for freezer meals",
    title: "Best Foil Casserole Pans With Lids for Freezer Meals",
    metaDescription: "Compare heavy-gauge 8x8 and 9x13 aluminum freezer pans with board and dome lids for postpartum meal trains, holidays, and high-volume family stock-ups.",
    amazonProductFocus: "heavy-duty 8x8 and 9x13 foil freezer pans with lids",
    uniqueVisualBrief: "Heavy-duty rectangular 8x8 and 9x13 aluminum baking pans with snug lids neatly stacked inside an upright freezer shelf",
    secondaryKeywords: ["foil freezer meal pans with lids", "8x8 disposable freezer pans", "postpartum freezer meal containers", "heavy duty aluminum freezer trays"],
  },

  // Cluster 7: small-freezer-optimization (3)
  {
    cluster: "small-freezer-optimization",
    slug: "best-stackable-wire-shelf-risers-for-small-freezers",
    primaryKeyword: "best stackable wire shelf risers for small freezers",
    title: "Best Stackable Wire Shelf Risers for Small Freezers",
    metaDescription: "Double vertical usability in tall top-freezer and apartment freezer compartments with epoxy-coated wire shelf risers tested for cold load stability.",
    amazonProductFocus: "epoxy-coated wire freezer shelf riser",
    uniqueVisualBrief: "Compact apartment top-freezer compartment upgraded with a white epoxy-coated metal shelf riser creating two crisp layers of flat-frozen meals",
    secondaryKeywords: ["small freezer shelf riser", "top freezer extra shelf organizer", "apartment freezer space saver", "stackable freezer wire rack"],
  },
  {
    cluster: "small-freezer-optimization",
    slug: "best-acrylic-file-folder-dividers-for-flat-freezer-bags",
    primaryKeyword: "best acrylic file folder dividers for flat freezer bags",
    title: "Best File-Folder Dividers for Flat Freezer Bags",
    metaDescription: "Compare vertical bookend-style acrylic and wire dividers that hold 12 to 20 flat-frozen quart and gallon meal bags upright like library books.",
    amazonProductFocus: "vertical file-folder freezer bag dividers",
    uniqueVisualBrief: "Crystal-clear vertical acrylic divider rack inside a compact freezer holding twelve flat-frozen meal pouches upright like neat library folders",
    secondaryKeywords: ["freezer bag file organizer", "vertical flat freeze divider", "acrylic freezer shelf divider", "flat bag storage rack"],
  },
  {
    cluster: "small-freezer-optimization",
    slug: "best-compact-freezer-starter-kits-for-apartments",
    primaryKeyword: "best compact freezer starter kits for apartments",
    title: "Best Compact Freezer Starter Kits for Apartments",
    metaDescription: "Curated low-footprint container, 1-cup silicone tray, and lay-flat quart bag bundles engineered for cramped 1.8 to 4.0 cu ft apartment freezers.",
    amazonProductFocus: "apartment small freezer meal prep starter kit",
    uniqueVisualBrief: "Ultra-compact kitchen counter setup showing slim rectangular containers, one 1-cup silicone tray, and flat quart bags sized for a small apartment freezer",
    secondaryKeywords: ["small apartment freezer organization", "mini freezer meal prep containers", "compact batch cooking kit", "tiny freezer space savers"],
  },

  // Cluster 8: food-expansion-thawing-safety (2)
  {
    cluster: "food-expansion-thawing-safety",
    slug: "best-digital-freezer-thermometers-with-temp-alarms",
    primaryKeyword: "best digital freezer thermometers with temp alarms",
    title: "Best Digital Freezer Thermometers With Temp Alarms",
    metaDescription: "Compare wireless and probe digital freezer thermometers with audible high-temp alarms to confirm your freezer holds 0°F during big batch load-ins.",
    amazonProductFocus: "digital freezer thermometer with high-temp alarm",
    uniqueVisualBrief: "Clean stainless steel kitchen countertop with a sleek digital freezer monitor sensor beside an organized freezer drawer filled with chilled meal containers",
    secondaryKeywords: ["digital freezer thermometer alarm", "wireless chest freezer monitor", "0 degree freezer temp gauge", "batch cooking food safety thermometer"],
  },
  {
    cluster: "food-expansion-thawing-safety",
    slug: "best-sheet-pan-cooling-racks-for-fast-batch-chilling",
    primaryKeyword: "best sheet pan cooling racks for fast batch chilling",
    title: "Best Sheet Pan Cooling Racks for Batch Chilling",
    metaDescription: "Compare stainless steel half-sheet pans and elevated wire racks that chill hot portioned containers rapidly and double as flat-freeze bag trays.",
    amazonProductFocus: "stainless steel cooling rack and half-sheet pan set",
    uniqueVisualBrief: "Two stainless steel rimmed half-sheet pans with elevated wire cooling racks holding freshly portioned glass meal containers cooling evenly on a kitchen island",
    secondaryKeywords: ["sheet pan flat freeze tray", "meal prep cooling rack set", "rapid cool batch cooking rack", "stainless half sheet freezer tray"],
  },
];

// ============================================================================
// 2. EXACTLY 1,500 INFORMATIONAL ARTICLES (210+210+185+190+175+200+170+160)
// ============================================================================
function buildInformationalSeeds() {
  const out = [];
  const seenSlugs = new Set(TRANSACTIONAL_SEEDS.map((t) => t.slug));
  const seenKws = new Set(TRANSACTIONAL_SEEDS.map((t) => t.primaryKeyword.toLowerCase()));

  function pushUnique(cluster, slug, primaryKeyword, title, metaDescription, amazonProductFocus, secondaryKeywords) {
    const cleanSlug = slugify(slug);
    const cleanKw = primaryKeyword.trim().toLowerCase();
    if (seenSlugs.has(cleanSlug) || seenKws.has(cleanKw)) return false;
    seenSlugs.add(cleanSlug);
    seenKws.add(cleanKw);
    out.push({
      cluster,
      slug: cleanSlug,
      primaryKeyword: cleanKw,
      title: fitLength(title, 48, 60, [" Guide", " Math", " Chart", " Explained"]),
      metaDescription: fitLength(
        metaDescription,
        138,
        155,
        [" Includes exact dimensions and stacking math.", " Practical family guide."]
      ),
      amazonProductFocus,
      secondaryKeywords,
    });
    return true;
  }

  // --- CLUSTER 1: freezer-drawer-capacity (target: 210) ---
  {
    const freezers = [
      { id: "french-door-30in", label: "30-Inch French-Door Bottom Drawer", short: "30-in French-Door Drawer" },
      { id: "french-door-33in", label: "33-Inch French-Door Bottom Drawer", short: "33-in French-Door Drawer" },
      { id: "french-door-36in", label: "36-Inch French-Door Bottom Drawer", short: "36-in French-Door Drawer" },
      { id: "french-door-upper-tray", label: "French-Door Upper Sliding Freezer Tray", short: "French-Door Upper Tray" },
      { id: "side-by-side-10in-shelf", label: "Side-by-Side 10-Inch Narrow Freezer Shelf", short: "Side-by-Side 10-in Shelf" },
      { id: "side-by-side-12in-shelf", label: "Side-by-Side 12-Inch Freezer Shelf", short: "Side-by-Side 12-in Shelf" },
      { id: "top-freezer-18cuft", label: "18 cu ft Top-Freezer Compartment", short: "18 cu ft Top Freezer" },
      { id: "top-freezer-21cuft", label: "21 cu ft Top-Freezer Main Deck", short: "21 cu ft Top Freezer" },
      { id: "chest-freezer-3-5cuft", label: "3.5 cu ft Mini Chest Freezer", short: "3.5 cu ft Chest Freezer" },
      { id: "chest-freezer-5cuft", label: "5.0 cu ft Compact Chest Freezer", short: "5 cu ft Chest Freezer" },
      { id: "chest-freezer-7cuft", label: "7.0 cu ft Family Chest Freezer", short: "7 cu ft Chest Freezer" },
      { id: "chest-freezer-10cuft", label: "10.0 cu ft Chest Freezer", short: "10 cu ft Chest Freezer" },
      { id: "chest-freezer-14cuft", label: "14.0 cu ft Deep Chest Freezer", short: "14 cu ft Chest Freezer" },
      { id: "upright-freezer-7cuft", label: "7.0 cu ft Compact Upright Freezer", short: "7 cu ft Upright Freezer" },
      { id: "upright-freezer-14cuft", label: "14.0 cu ft Upright Deep Freezer", short: "14 cu ft Upright Freezer" },
      { id: "upright-freezer-17cuft", label: "17.0 cu ft Family Upright Freezer", short: "17 cu ft Upright Freezer" },
      { id: "upright-freezer-21cuft", label: "21.0 cu ft Garage Upright Freezer", short: "21 cu ft Upright Freezer" },
      { id: "apartment-1-8cuft", label: "1.8 cu ft Apartment Upper Freezer Box", short: "1.8 cu ft Apartment Freezer" },
      { id: "rv-2-5cuft", label: "2.5 cu ft RV Two-Door Freezer", short: "2.5 cu ft RV Freezer" },
      { id: "undercounter-drawer", label: "24-Inch Under-Counter Freezer Drawer", short: "24-in Under-Counter Drawer" },
      { id: "counter-depth-bottom", label: "Counter-Depth Bottom Pull-Out Freezer", short: "Counter-Depth Freezer" },
    ];
    const formats = [
      { id: "16oz-containers", label: "16-oz Rectangular Meal Containers", short: "16-oz Containers" },
      { id: "24oz-containers", label: "24-oz Glass Meal Prep Containers", short: "24-oz Containers" },
      { id: "32oz-soup-boxes", label: "32-oz Soup & Stew Containers", short: "32-oz Soup Boxes" },
      { id: "64oz-casseroles", label: "64-oz Family Casserole Dishes", short: "64-oz Casseroles" },
      { id: "1cup-silicone-bricks", label: "1-Cup Popped Silicone Soup Bricks", short: "1-Cup Soup Bricks" },
      { id: "2cup-silicone-bricks", label: "2-Cup Silicone Chili Bricks", short: "2-Cup Chili Bricks" },
      { id: "flat-quart-bags", label: "Lay-Flat Reusable Quart Bags", short: "Flat Quart Bags" },
      { id: "flat-gallon-bags", label: "Lay-Flat Reusable Gallon Bags", short: "Flat Gallon Bags" },
      { id: "8x8-foil-pans", label: "8x8-Inch Foil Casserole Pans", short: "8x8 Foil Pans" },
      { id: "9x13-foil-pans", label: "9x13-Inch Family Bake Pans", short: "9x13 Foil Pans" },
    ];
    let count = 0;
    for (const f of freezers) {
      for (const fmt of formats) {
        if (count >= 210) break;
        const ok = pushUnique(
          "freezer-drawer-capacity",
          `how-many-${fmt.id}-fit-in-${f.id}`,
          `how many ${fmt.label.toLowerCase()} fit in a ${f.label.toLowerCase()}`,
          `How Many ${fmt.short} Fit in a ${f.short}?`,
          `Exact packing grid showing how many ${fmt.label.toLowerCase()} fit inside a ${f.label.toLowerCase()} after rail taper, lid rims, and airflow clearance.`,
          `${fmt.label} for ${f.short}`,
          [`${f.short.toLowerCase()} capacity`, `${fmt.short.toLowerCase()} freezer math`, `freezer drawer packing grid`, `usable freezer cubic inches`]
        );
        if (ok) count++;
      }
    }
  }

  // --- CLUSTER 2: stackable-freezer-containers (target: 210) ---
  {
    const sizes = [
      { id: "8oz", label: "8-oz (1-Cup)" },
      { id: "12oz", label: "12-oz (1.5-Cup)" },
      { id: "16oz", label: "16-oz (2-Cup)" },
      { id: "24oz", label: "24-oz (3-Cup)" },
      { id: "28oz", label: "28-oz (3.5-Cup)" },
      { id: "32oz", label: "32-oz (4-Cup)" },
      { id: "38oz", label: "38-oz (4.7-Cup)" },
      { id: "48oz", label: "48-oz (6-Cup)" },
      { id: "64oz", label: "64-oz (8-Cup)" },
      { id: "80oz", label: "80-oz (10-Cup)" },
    ];
    const topics = [
      { id: "outer-lid-dimensions-shelf-fit", kw: "outer lid dimensions and shelf grid fit", title: (s) => `${s.label} Freezer Containers: Outer Rim & Shelf Fit` },
      { id: "draft-angle-taper-volume-loss", kw: "draft angle wall taper volume loss", title: (s) => `${s.label} Freezer Boxes: Taper Waste vs Straight Walls` },
      { id: "safe-stacking-height-glass-vs-pp", kw: "safe vertical stacking height glass vs plastic", title: (s) => `Safe Stacking Height for ${s.label} Freezer Containers` },
      { id: "headspace-fill-line-soup-broth", kw: "soup and broth headspace fill line math", title: (s) => `${s.label} Freezer Container Headspace Math for Soups` },
      { id: "borosilicate-cold-shock-oven-rules", kw: "borosilicate glass thermal shock rules", title: (s) => `Freezer-to-Oven Rules for ${s.label} Glass Containers` },
      { id: "narrow-11-inch-shelf-packing-layout", kw: "11 inch narrow shelf packing layout", title: (s) => `Packing ${s.label} Containers on an 11-in Freezer Shelf` },
      { id: "standard-14-inch-drawer-grid-math", kw: "14 inch deep drawer grid calculation", title: (s) => `14-in Drawer Packing Grid for ${s.label} Containers` },
      { id: "deep-18-inch-upright-shelf-rows", kw: "18 inch upright freezer shelf row count", title: (s) => `18-in Upright Shelf Layout for ${s.label} Containers` },
      { id: "chest-freezer-basket-fit-count", kw: "chest freezer wire basket fit count", title: (s) => `Fitting ${s.label} Containers Inside Chest Baskets` },
      { id: "silicone-gasket-freezer-burn-seal", kw: "silicone lid gasket freezer burn prevention", title: (s) => `Gasket Seal Guide for ${s.label} Freezer Containers` },
      { id: "weight-load-wire-freezer-shelves", kw: "loaded glass weight on wire freezer shelves", title: (s) => `Weight Load Math: ${s.label} Glass Stacks on Wire Shelves` },
      { id: "mixing-rectangular-and-square-footprints", kw: "modular footprint pairing with square tubs", title: (s) => `Pairing ${s.label} Rectangular & Square Freezer Tubs` },
      { id: "lid-latch-brittleness-sub-zero-care", kw: "locking lid latch care at zero degrees", title: (s) => `Preventing Cracked Latches on ${s.label} Freezer Boxes` },
      { id: "adult-and-kid-portion-yield-chart", kw: "adult and kid meal portion yield chart", title: (s) => `Family Portion Yield Chart for ${s.label} Containers` },
      { id: "batch-pot-conversion-6qt-8qt", kw: "6 quart and 8 quart batch pot container count", title: (s) => `How Many ${s.label} Containers for a 6-Qt or 8-Qt Pot?` },
      { id: "stainless-steel-vs-glass-freeze-speed", kw: "stainless steel vs glass freezing speed", title: (s) => `${s.label} Stainless vs Glass: Freeze Speed & Stacking` },
      { id: "nested-empty-cabinet-storage-footprint", kw: "empty nested cabinet storage footprint", title: (s) => `Cabinet Nesting Space for ${s.label} Freezer Sets` },
      { id: "microwave-venting-reheat-warp-prevention", kw: "microwave venting to stop lid warping", title: (s) => `Stop Lid Warping on ${s.label} Freezer Containers` },
      { id: "tomato-sauce-stain-and-odor-control", kw: "tomato sauce stain and odor prevention", title: (s) => `Stain & Odor Care for ${s.label} Freezer Containers` },
      { id: "round-deli-tub-vs-rectangular-space-gain", kw: "round deli tub vs rectangular space gain", title: (s) => `${s.label} Rectangular vs Round Deli Tubs Space Math` },
      { id: "fridge-thaw-shelf-space-requirement", kw: "overnight fridge thaw shelf footprint", title: (s) => `Fridge Thaw Footprint for ${s.label} Batch Containers` },
    ];
    let count = 0;
    for (const s of sizes) {
      for (const t of topics) {
        if (count >= 210) break;
        const ok = pushUnique(
          "stackable-freezer-containers",
          `${s.id}-freezer-containers-${t.id}`,
          `${s.label.toLowerCase()} freezer containers ${t.kw}`,
          t.title(s),
          `Technical breakdown of ${s.label} stackable freezer containers covering ${t.kw}, measured outer dimensions, and real family drawer stacking math.`,
          `${s.label} stackable freezer containers`,
          [`${s.id} meal prep box`, `stackable freezer container geometry`, `modular freezer stacking`, `freezer container dimensions`]
        );
        if (ok) count++;
      }
    }
  }

  // --- CLUSTER 3: silicone-freezing-trays (target: 185) ---
  {
    const trays = [
      { id: "2tbsp-cube", label: "2-Tablespoon Silicone Tray", short: "2-Tbsp Tray" },
      { id: "half-cup-tray", label: "1/2-Cup (4-oz) Silicone Tray", short: "1/2-Cup Tray" },
      { id: "1cup-tray", label: "1-Cup (8-oz) Silicone Tray", short: "1-Cup Tray" },
      { id: "2cup-tray", label: "2-Cup (16-oz) Silicone Tray", short: "2-Cup Tray" },
      { id: "lasagna-brick-mold", label: "Rectangular Casserole Silicone Mold", short: "Casserole Mold" },
    ];
    const foods = [
      { id: "chicken-bone-broth", label: "Chicken Bone Broth" },
      { id: "beef-vegetable-stew", label: "Beef & Vegetable Stew" },
      { id: "tomato-marinara-sauce", label: "Tomato Marinara Sauce" },
      { id: "black-bean-chili", label: "Black Bean & Beef Chili" },
      { id: "coconut-red-curry", label: "Coconut Red Curry" },
      { id: "cooked-jasmine-rice", label: "Cooked Jasmine & Brown Rice" },
      { id: "shredded-bbq-chicken", label: "Shredded BBQ Chicken" },
      { id: "lentil-dahl-soup", label: "Red Lentil Dal Soup" },
      { id: "creamy-butternut-soup", label: "Creamy Butternut Squash Soup" },
      { id: "bolognese-meat-sauce", label: "Bolognese Meat Sauce" },
      { id: "steel-cut-oatmeal", label: "Batch Steel-Cut Oatmeal" },
      { id: "taco-seasoned-ground-beef", label: "Taco Ground Beef" },
      { id: "basil-garlic-pesto", label: "Basil & Garlic Pesto" },
      { id: "caramelized-onions-mirepoix", label: "Caramelized Onions & Mirepoix" },
      { id: "smoothie-greens-base", label: "Smoothie Fruit & Greens Base" },
      { id: "turkey-gravy-stock", label: "Turkey Gravy & Pan Stock" },
      { id: "baked-mac-and-cheese", label: "Baked Mac & Cheese Portions" },
      { id: "refried-pinto-beans", label: "Seasoned Refried Beans" },
      { id: "pulled-pork-carnitas", label: "Pulled Pork Carnitas" },
      { id: "minestrone-pasta-soup", label: "Minestrone Soup Base" },
      { id: "chicken-tikka-masala", label: "Chicken Tikka Masala" },
      { id: "enchilada-red-sauce", label: "Homemade Enchilada Sauce" },
      { id: "mashed-sweet-potatoes", label: "Mashed Sweet Potatoes" },
      { id: "thai-peanut-sauce", label: "Thai Peanut Noodle Sauce" },
      { id: "baby-sweet-pea-puree", label: "Baby Vegetable Purees" },
      { id: "broccoli-cheddar-soup", label: "Broccoli Cheddar Soup" },
      { id: "beef-birria-consomme", label: "Beef Birria & Consomme" },
      { id: "quinoa-pilaf-sides", label: "Cooked Quinoa Pilaf Sides" },
      { id: "white-chicken-chili", label: "White Chicken Chili" },
      { id: "roasted-garlic-tomato-bisque", label: "Roasted Tomato Bisque" },
      { id: "teriyaki-stir-fry-sauce", label: "Teriyaki Stir-Fry Sauce" },
      { id: "split-pea-ham-soup", label: "Split Pea & Ham Soup" },
      { id: "french-onion-soup-base", label: "French Onion Soup Base" },
      { id: "alfredo-cream-sauce", label: "Freezer-Safe Cream Sauce" },
      { id: "baked-ziti-portions", label: "Baked Ziti Meal Blocks" },
      { id: "shepherds-pie-filling", label: "Shepherd's Pie Filling" },
      { id: "breakfast-egg-bake-squares", label: "Breakfast Egg Bake Squares" },
    ];
    let count = 0;
    for (const tr of trays) {
      for (const food of foods) {
        if (count >= 185) break;
        const ok = pushUnique(
          "silicone-freezing-trays",
          `freezing-${food.id}-in-${tr.id}`,
          `freezing ${food.label.toLowerCase()} in a ${tr.label.toLowerCase()}`,
          `Freezing ${food.label} in a ${tr.short}: Brick Math`,
          `Step-by-step guide to freezing ${food.label.toLowerCase()} in a ${tr.label.toLowerCase()}—including freeze-solid time, pop-out transfer, and gallon-bag brick counts.`,
          `${tr.label} for ${food.label}`,
          [`freeze pop and bag method`, `${tr.short.toLowerCase()} portion yield`, `silicone brick packing density`, `freezing ${food.label.toLowerCase()} cleanly`]
        );
        if (ok) count++;
      }
    }
  }

  // --- CLUSTER 4: reusable-freezer-bags (target: 190) ---
  {
    const bags = [
      { id: "pint-peva", label: "Pint PEVA Reusable Bag", short: "Pint PEVA Bag" },
      { id: "quart-peva", label: "Quart Lay-Flat PEVA Bag", short: "Quart PEVA Bag" },
      { id: "half-gallon-peva", label: "Half-Gallon PEVA Bag", short: "Half-Gallon PEVA" },
      { id: "gallon-peva", label: "Gallon Lay-Flat PEVA Bag", short: "Gallon PEVA Bag" },
      { id: "pint-silicone", label: "Pint Platinum Silicone Bag", short: "Pint Silicone Bag" },
      { id: "quart-silicone", label: "Quart Platinum Silicone Bag", short: "Quart Silicone Bag" },
      { id: "half-gallon-silicone", label: "Half-Gallon Silicone Bag", short: "Half-Gal Silicone" },
      { id: "gallon-silicone", label: "Gallon Platinum Silicone Bag", short: "Gallon Silicone Bag" },
      { id: "2gallon-master-bag", label: "2-Gallon Brick Master Bag", short: "2-Gal Master Bag" },
      { id: "reusable-vacuum-bag", label: "Reusable Valve Vacuum Bag", short: "Valve Vacuum Bag" },
    ];
    const techniques = [
      { id: "flat-freeze-0-5in-slab-math", kw: "0.5 inch flat freeze slab capacity math", title: (b) => `${b.short}: 0.5-in Flat-Freeze Slab Volume Math` },
      { id: "flat-freeze-0-75in-slab-math", kw: "0.75 inch flat freeze slab packing guide", title: (b) => `${b.short}: 0.75-in Flat-Freeze Packing Guide` },
      { id: "flat-freeze-1in-brick-stacking", kw: "1 inch thick flat meal stacking density", title: (b) => `Stacking 1-in Flat ${b.short}s in Freezer Drawers` },
      { id: "vertical-file-folder-bin-count", kw: "vertical file folder bin capacity count", title: (b) => `How Many ${b.short}s File Vertically in One Bin?` },
      { id: "water-displacement-air-removal", kw: "water immersion air removal technique", title: (b) => `Water-Immersion Air Removal for ${b.short}s` },
      { id: "sheet-pan-pre-freeze-leveling", kw: "sheet pan flat pre-freeze leveling method", title: (b) => `Sheet-Pan Flat Freezing With ${b.short}s` },
      { id: "marinating-meat-portion-ratios", kw: "marinated protein dump meal ratios", title: (b) => `Dump-Meal Marinade Ratios for ${b.short}s` },
      { id: "soup-and-broth-max-safe-fill-oz", kw: "maximum safe liquid fill line in ounces", title: (b) => `Max Safe Liquid Fill Line for a ${b.short}` },
      { id: "shredded-protein-compaction-guide", kw: "shredded chicken and pork flat packing", title: (b) => `Flat-Packing Shredded Meat in ${b.short}s` },
      { id: "holding-popped-silicone-soup-bricks", kw: "how many silicone soup bricks fit inside", title: (b) => `How Many Silicone Soup Bricks Fit in a ${b.short}?` },
      { id: "preventing-double-zip-seam-splits", kw: "preventing zipper track splits at zero degrees", title: (b) => `Stop Seal Splits on ${b.short}s at 0°F` },
      { id: "fast-cold-water-bowl-thaw-times", kw: "cold water bath thawing speed chart", title: (b) => `Cold-Water Thaw Times for Flat ${b.short}s` },
      { id: "washing-and-drying-turnaround-batch-day", kw: "fast washing and air drying workflow", title: (b) => `Fast Wash & Dry Turnaround for ${b.short}s` },
      { id: "removing-tomato-and-curry-stains", kw: "removing tomato and turmeric stains safely", title: (b) => `Removing Curry & Tomato Stains From ${b.short}s` },
      { id: "eliminating-garlic-and-onion-odors", kw: "eliminating garlic and onion freezer odors", title: (b) => `Deodorizing Garlic & Onion Smells in ${b.short}s` },
      { id: "freezer-burn-timeline-30-to-180-days", kw: "freezer burn shelf life 30 to 180 days", title: (b) => `Freezer-Burn Timeline Inside ${b.short}s` },
      { id: "French-door-lower-basket-filing-plan", kw: "french door lower basket vertical filing", title: (b) => `Filing ${b.short}s in French-Door Bottom Baskets` },
      { id: "side-by-side-narrow-shelf-vertical-pack", kw: "side by side narrow shelf vertical packing", title: (b) => `Vertical ${b.short} Packing for Side-by-Side Shelves` },
      { id: "cost-per-use-vs-disposable-freezer-bags", kw: "5 year cost per use vs disposable bags", title: (b) => `${b.short} vs Disposable Bags: 5-Year Family Cost` },
    ];
    let count = 0;
    for (const b of bags) {
      for (const tech of techniques) {
        if (count >= 190) break;
        const ok = pushUnique(
          "reusable-freezer-bags",
          `${b.id}-${tech.id}`,
          `${b.label.toLowerCase()} ${tech.kw}`,
          tech.title(b),
          `Practical guide to ${b.label.toLowerCase()} covering ${tech.kw}, flat-freeze thickness math, and maximizing family drawer capacity.`,
          `${b.label} flat-freezing system`,
          [`flat freezing meal bags`, `vertical freezer bag filing`, `${b.short.toLowerCase()} capacity`, `reusable freezer bag care`]
        );
        if (ok) count++;
      }
    }
  }

  // --- CLUSTER 5: freezer-labels-inventory (target: 175) ---
  {
    const surfaces = [
      { id: "borosilicate-glass", label: "Borosilicate Glass Containers", short: "Glass Containers" },
      { id: "textured-polypropylene", label: "Textured Polypropylene Tubs", short: "Plastic Tubs" },
      { id: "platinum-silicone-bags", label: "Platinum Silicone Freezer Bags", short: "Silicone Bags" },
      { id: "peva-reusable-bags", label: "PEVA Reusable Freezer Bags", short: "PEVA Bags" },
      { id: "stainless-steel-boxes", label: "Stainless Steel Freezer Boxes", short: "Steel Boxes" },
      { id: "aluminum-foil-pans", label: "Aluminum Foil Casserole Pans", short: "Foil Pans" },
      { id: "vacuum-sealer-pouches", label: "Embossed Vacuum Sealer Pouches", short: "Vacuum Pouches" },
    ];
    const labelTopics = [
      { id: "why-labels-peel-at-zero-degrees", kw: "why adhesive labels peel at zero degrees", title: (s) => `Why Labels Peel Off ${s.short} at 0°F (And Fixes)` },
      { id: "pre-chill-dry-application-protocol", kw: "pre-freeze dry surface labeling protocol", title: (s) => `Pre-Freeze Dry Labeling Protocol for ${s.short}` },
      { id: "labeling-over-frost-and-condensation", kw: "labeling over frost and cold condensation", title: (s) => `How to Label Cold Frosted ${s.short} Reliably` },
      { id: "dissolvable-label-adhesion-and-rinse", kw: "dissolvable label hold and warm rinse test", title: (s) => `Dissolvable Labels on ${s.short}: Hold & Rinse` },
      { id: "laminated-thermal-tape-durability", kw: "laminated thermal tape cold durability", title: (s) => `Thermal Laminated Tape on ${s.short} at -18°C` },
      { id: "removable-freezer-tape-residue-test", kw: "removable freezer tape zero residue guide", title: (s) => `Zero-Residue Freezer Tape Guide for ${s.short}` },
      { id: "permanent-marker-smudge-proof-ink", kw: "smudge proof marker ink selection", title: (s) => `Smudge-Proof Marker Ink Guide for ${s.short}` },
      { id: "essential-4-field-batch-label-format", kw: "4 field dish date portion reheat label format", title: (s) => `Best 4-Field Label Format for ${s.short}` },
      { id: "color-coding-by-protein-and-allergen", kw: "color coding by protein and family allergen", title: (s) => `Color-Coding ${s.short} by Protein & Allergen` },
      { id: "color-coding-by-cook-month-fifo", kw: "color coding by cook month for FIFO rotation", title: (s) => `Monthly Color-Code FIFO System for ${s.short}` },
      { id: "top-lid-vs-front-edge-visibility-placement", kw: "top lid vs front edge label placement", title: (s) => `Top vs Front-Edge Label Placement on ${s.short}` },
      { id: "reheat-instruction-shorthand-codes", kw: "oven and microwave reheat shorthand codes", title: (s) => `Reheat Shorthand Codes to Print on ${s.short}` },
      { id: "linking-labels-to-magnetic-door-board", kw: "syncing container tags to door inventory board", title: (s) => `Syncing ${s.short} Labels to a Door Inventory Board` },
      { id: "spreadsheet-and-qr-inventory-workflow", kw: "household spreadsheet and QR batch inventory", title: (s) => `Simple QR & Sheet Inventory for ${s.short}` },
      { id: "chest-freezer-basket-zone-tagging", kw: "chest freezer basket zone tagging system", title: (s) => `Chest Freezer Zone Tagging for ${s.short}` },
      { id: "french-door-drawer-fifo-front-shift", kw: "french door drawer front-to-back FIFO shift", title: (s) => `French-Door FIFO Rotation With ${s.short}` },
      { id: "side-by-side-shelf-spine-labeling", kw: "side by side shelf spine labeling layout", title: (s) => `Spine-Edge Labeling for ${s.short} in Narrow Shelves` },
      { id: "postpartum-and-meal-train-guest-labels", kw: "clear thawing labels for family helpers", title: (s) => `Helper-Friendly Thaw Labels for ${s.short}` },
      { id: "safe-use-by-date-chart-30-60-90-days", kw: "30 60 90 day freezer quality date chart", title: (s) => `30/60/90-Day Quality Dates for ${s.short}` },
      { id: "dishwasher-safe-reusable-label-prep", kw: "keeping reusable labels intact in dishwashers", title: (s) => `Dishwasher Care for Labeled ${s.short}` },
      { id: "zero-waste-wax-pencil-and-chinagraph", kw: "wax grease pencil labeling performance", title: (s) => `Wax Grease Pencils on ${s.short}: Pros & Limits` },
      { id: "preventing-mystery-meals-weekly-audit", kw: "5 minute weekly freezer audit routine", title: (s) => `5-Minute Weekly Audit for Labeled ${s.short}` },
      { id: "deep-freeze-minus-10f-adhesive-spec", kw: "minus 10 degree deep freeze adhesive spec", title: (s) => `-10°F Deep-Freeze Adhesive Specs for ${s.short}` },
      { id: "portion-count-decrement-tick-system", kw: "portion count tick marks for multi-use packs", title: (s) => `Portion Tick-Off Labels for Multi-Meal ${s.short}` },
      { id: "kid-friendly-icon-and-snack-labeling", kw: "kid friendly grab and heat freezer labels", title: (s) => `Kid-Friendly Grab-&-Heat Labels for ${s.short}` },
    ];
    let count = 0;
    for (const s of surfaces) {
      for (const lt of labelTopics) {
        if (count >= 175) break;
        const ok = pushUnique(
          "freezer-labels-inventory",
          `${s.id}-${lt.id}`,
          `${s.label.toLowerCase()} ${lt.kw}`,
          lt.title(s),
          `How to apply and rotate cold-proof labels on ${s.label.toLowerCase()} covering ${lt.kw} so every family meal stays legible at 0°F (-18°C).`,
          `cold-resistant freezer labels for ${s.short}`,
          [`freezer labeling system`, `fifo freezer rotation`, `0 degree freezer adhesive`, `${s.short.toLowerCase()} labels`]
        );
        if (ok) count++;
      }
    }
  }

  // --- CLUSTER 6: family-portion-distribution (target: 200) ---
  {
    const households = [
      { id: "2-adults", label: "Couple (2 Adults)", short: "2 Adults" },
      { id: "2-adults-1-toddler", label: "Family of 3 (2 Adults + Toddler)", short: "Family of 3" },
      { id: "family-of-4-young-kids", label: "Family of 4 (Young Kids)", short: "Family of 4 (Kids)" },
      { id: "family-of-4-teens", label: "Family of 4 (Teen Athletes)", short: "Family of 4 (Teens)" },
      { id: "family-of-5", label: "Family of 5", short: "Family of 5" },
      { id: "family-of-6", label: "Large Family of 6", short: "Family of 6" },
      { id: "postpartum-parents", label: "New Parents (Postpartum Prep)", short: "Postpartum Family" },
      { id: "shift-workers-couple", label: "Shift-Worker Household", short: "Shift Workers" },
    ];
    const batchPlans = [
      { id: "5-day-weeknight-dinner-plan", kw: "5 day weeknight dinner freezer math", title: (h) => `5-Day Freezer Dinner Plan for ${h.short}` },
      { id: "7-day-full-week-batch-plan", kw: "7 day full week freezer portion count", title: (h) => `7-Day Batch Freezer Plan for ${h.short}` },
      { id: "14-day-biweekly-freezer-stockup", kw: "14 day biweekly freezer stock up math", title: (h) => `14-Day Freezer Stock-Up Math for ${h.short}` },
      { id: "30-day-once-a-month-freezer-plan", kw: "30 day once a month freezer space needed", title: (h) => `30-Day Freezer Space Needed for ${h.short}` },
      { id: "6-quart-instant-pot-portion-split", kw: "6 quart instant pot yield into containers", title: (h) => `Splitting a 6-Qt Instant Pot Batch for ${h.short}` },
      { id: "8-quart-slow-cooker-portion-split", kw: "8 quart slow cooker yield into containers", title: (h) => `Splitting an 8-Qt Slow Cooker Batch for ${h.short}` },
      { id: "12-quart-stockpot-soup-conversion", kw: "12 quart stockpot soup container count", title: (h) => `12-Qt Stockpot Soup Math for ${h.short}` },
      { id: "double-9x13-casserole-portioning", kw: "double 9x13 casserole freezer portioning", title: (h) => `Portioning Double 9x13 Casseroles for ${h.short}` },
      { id: "double-sheet-pan-protein-prep", kw: "double sheet pan roasted protein freezing", title: (h) => `Sheet-Pan Protein Freezer Math for ${h.short}` },
      { id: "family-entree-vs-solo-lunch-split", kw: "splitting batch dinners and solo work lunches", title: (h) => `Dinner vs Solo Lunch Split for ${h.short}` },
      { id: "soup-and-chili-ounce-allocation", kw: "soup and chili exact ounces per eater", title: (h) => `Soup & Chili Ounce Math for ${h.short}` },
      { id: "cooked-rice-and-grain-brick-ratios", kw: "cooked rice and grain freezer brick ratios", title: (h) => `Frozen Rice & Grain Brick Math for ${h.short}` },
      { id: "breakfast-burrito-and-egg-muffin-count", kw: "breakfast burrito and egg muffin drawer math", title: (h) => `Breakfast Batch Freezer Count for ${h.short}` },
      { id: "pasta-bake-and-lasagna-pan-sizing", kw: "pasta bake and lasagna pan sizing chart", title: (h) => `Lasagna & Pasta Pan Sizing for ${h.short}` },
      { id: "shredded-chicken-and-beef-base-prep", kw: "versatile shredded meat base freezer math", title: (h) => `Shredded Meat Base Packing for ${h.short}` },
      { id: "sauce-and-curry-cube-dinner-pairing", kw: "1 cup sauce cubes paired with fresh pasta", title: (h) => `Sauce Cube Dinner Ratios for ${h.short}` },
      { id: "minimum-freezer-cubic-feet-needed", kw: "minimum freezer cubic feet required", title: (h) => `How Many Freezer Cu Ft Does ${h.short} Need?` },
      { id: "hybrid-container-and-flat-bag-shopping-list", kw: "hybrid container and flat bag shopping list", title: (h) => `Container & Bag Shopping List for ${h.short}` },
      { id: "sunday-3-hour-batch-cooling-schedule", kw: "sunday 3 hour batch cooking cooling timeline", title: (h) => `Sunday Batch Cooling Schedule for ${h.short}` },
      { id: "rotating-4-core-recipes-without-fatigue", kw: "rotating 4 batch recipes without meal fatigue", title: (h) => `Rotating 4 Core Freezer Meals for ${h.short}` },
      { id: "toddler-and-adult-dual-portion-containers", kw: "splitting adult and kid portion container sizes", title: (h) => `Dual Adult/Kid Container Sizing for ${h.short}` },
      { id: "emergency-sick-day-backup-meal-reserve", kw: "keeping a 4 night backup freezer meal reserve", title: (h) => `4-Night Backup Freezer Reserve for ${h.short}` },
      { id: "grocery-budget-savings-per-freezer-cuft", kw: "batch cooking grocery savings per cubic foot", title: (h) => `Freezer Batch Grocery Savings for ${h.short}` },
      { id: "balancing-frozen-produce-and-cooked-meals", kw: "allocating drawer ratio for produce vs meals", title: (h) => `Produce vs Cooked Meal Ratio for ${h.short}` },
      { id: "holiday-and-busy-season-freezer-ramp", kw: "ramping freezer stock before busy school weeks", title: (h) => `Busy-Week Freezer Ramp Plan for ${h.short}` },
    ];
    let count = 0;
    for (const h of households) {
      for (const bp of batchPlans) {
        if (count >= 200) break;
        const ok = pushUnique(
          "family-portion-distribution",
          `${h.id}-${bp.id}`,
          `${h.label.toLowerCase()} ${bp.kw}`,
          bp.title(h),
          `Exact family portion math for ${h.label.toLowerCase()} covering ${bp.kw}, container counts, drawer cubic inches, and zero-waste batch scheduling.`,
          `family batch containers for ${h.short}`,
          [`family batch cooking math`, `freezer portion planning`, `${h.short.toLowerCase()} meal prep`, `multi-day freezer portions`]
        );
        if (ok) count++;
      }
    }
  }

  // --- CLUSTER 7: small-freezer-optimization (target: 170) ---
  {
    const crampedTypes = [
      { id: "apartment-top-freezer", label: "Apartment Top-Freezer", short: "Apartment Top Freezer" },
      { id: "narrow-side-by-side", label: "Narrow Side-by-Side Freezer", short: "Side-by-Side Freezer" },
      { id: "shallow-french-door", label: "Shallow French-Door Drawer", short: "French-Door Drawer" },
      { id: "mini-1-8cuft-box", label: "1.8 cu ft Mini Freezer Box", short: "Mini Freezer Box" },
      { id: "shared-roommate-shelf", label: "Single Shared Roommate Shelf", short: "Shared Freezer Shelf" },
      { id: "compact-5cuft-chest", label: "Compact 5 cu ft Chest Freezer", short: "5 cu ft Chest" },
      { id: "rv-camper-freezer", label: "RV & Camper Two-Door Freezer", short: "RV Freezer" },
      { id: "studio-undercounter", label: "Studio Under-Counter Freezer", short: "Under-Counter Freezer" },
      { id: "garage-overflow-upright", label: "Compact 7 cu ft Upright", short: "7 cu ft Upright" },
      { id: "dorm-combo-freezer", label: "Small Dual-Door Dorm Freezer", short: "Small Combo Freezer" },
    ];
    const fixes = [
      { id: "working-around-ice-maker-bin", kw: "reclaiming space around an ice maker bin", title: (c) => `Reclaiming Ice-Maker Space in a ${c.short}` },
      { id: "compressor-hump-step-layout", kw: "packing the compressor hump step cleanly", title: (c) => `Packing Around the Step in a ${c.short}` },
      { id: "eliminating-round-tub-dead-corners", kw: "eliminating round container dead corners", title: (c) => `Cutting Round-Tub Waste in a ${c.short}` },
      { id: "vertical-tetris-file-folder-bags", kw: "vertical file folder flat bag tetris", title: (c) => `Vertical Flat-Bag Tetris for a ${c.short}` },
      { id: "pop-and-bag-silicone-brick-density", kw: "popping silicone soup bricks to gain 35 percent", title: (c) => `+35% Density With Soup Bricks in a ${c.short}` },
      { id: "safe-door-bin-items-vs-perishables", kw: "what belongs in warm freezer door bins", title: (c) => `Door-Bin Storage Rules for a ${c.short}` },
      { id: "preserving-rear-evaporator-vent-gap", kw: "protecting rear cold air vent clearance", title: (c) => `Cold-Air Vent Clearance in a ${c.short}` },
      { id: "unboxing-cardboard-commercial-foods", kw: "unboxing bulky cardboard freezer cartons", title: (c) => `Unboxing Cardboard Cartons in a ${c.short}` },
      { id: "adding-wire-shelf-riser-for-height", kw: "splitting tall cavities with a wire riser", title: (c) => `Adding a Wire Shelf Riser to a ${c.short}` },
      { id: "slim-pull-out-bins-for-back-row-access", kw: "using slim bins to stop lost back row meals", title: (c) => `Stop Lost Back-Row Meals in a ${c.short}` },
      { id: "hybrid-60-40-flat-vs-rigid-ratio", kw: "60 40 flat bag to rigid box packing ratio", title: (c) => `Best 60/40 Flat-to-Rigid Ratio for a ${c.short}` },
      { id: "sloped-basket-wall-packing-tricks", kw: "packing sloped drawer walls without jamming", title: (c) => `Packing Sloped Walls in a ${c.short}` },
      { id: "zoning-everyday-groceries-vs-batch-meals", kw: "separating daily ice and veggies from batch meals", title: (c) => `Zoning Groceries vs Batch Meals in a ${c.short}` },
      { id: "flat-freezing-ground-meat-into-squares", kw: "flat freezing raw meat into stackable squares", title: (c) => `Flat-Freezing Meat Squares for a ${c.short}` },
      { id: "choosing-single-modular-lid-footprint", kw: "standardizing one container lid footprint", title: (c) => `One-Footprint Container Rule for a ${c.short}` },
      { id: "preventing-avalanche-on-narrow-shelves", kw: "stopping frozen package avalanches safely", title: (c) => `Stop Freezer Avalanches in a ${c.short}` },
      { id: "defrost-and-reset-quarterly-audit", kw: "quarterly frost removal and capacity reset", title: (c) => `Quarterly Frost & Space Reset for a ${c.short}` },
    ];
    let count = 0;
    for (const c of crampedTypes) {
      for (const fx of fixes) {
        if (count >= 170) break;
        const ok = pushUnique(
          "small-freezer-optimization",
          `${c.id}-${fx.id}`,
          `${c.label.toLowerCase()} ${fx.kw}`,
          fx.title(c),
          `Space-saving layout guide for a ${c.label.toLowerCase()} explaining ${fx.kw} to rescue 25%–40% wasted volume without buying a second freezer.`,
          `space-saving organizers for ${c.short}`,
          [`small freezer optimization`, `vertical freezer tetris`, `${c.short.toLowerCase()} storage`, `maximize small freezer space`]
        );
        if (ok) count++;
      }
    }
  }

  // --- CLUSTER 8: food-expansion-thawing-safety (target: 160) ---
  {
    const foods = [
      { id: "clear-bone-broth", label: "Clear Bone Broth & Stock", short: "Bone Broth" },
      { id: "tomato-marinara", label: "Tomato & Marinara Sauce", short: "Marinara Sauce" },
      { id: "dairy-cream-soup", label: "Dairy & Cream-Based Soups", short: "Cream Soups" },
      { id: "chunky-beef-stew", label: "Chunky Beef & Potato Stew", short: "Beef Stew" },
      { id: "cooked-beans-lentils", label: "Cooked Beans & Lentils", short: "Beans & Lentils" },
      { id: "baked-pasta-lasagna", label: "Baked Pasta & Lasagna", short: "Baked Pasta" },
      { id: "cooked-rice-quinoa", label: "Cooked Rice & Quinoa", short: "Rice & Quinoa" },
      { id: "mashed-potatoes-purees", label: "Mashed Potatoes & Purees", short: "Mashed Potatoes" },
      { id: "braised-shredded-meats", label: "Braised & Shredded Meats", short: "Shredded Meats" },
      { id: "yeast-bread-and-pizza-dough", label: "Bread & Pizza Dough", short: "Bread Dough" },
    ];
    const scienceTopics = [
      { id: "exact-water-expansion-headspace-pct", kw: "thermal expansion headspace percentage chart", title: (f) => `${f.short} Freezing Expansion: Exact Headspace Chart` },
      { id: "preventing-cracked-glass-jars-and-boxes", kw: "preventing cracked glass containers in freezer", title: (f) => `Stop Cracked Glass When Freezing ${f.short}` },
      { id: "safe-counter-to-fridge-cooling-timeline", kw: "two hour safe pre-freeze cooling timeline", title: (f) => `Safe Pre-Freeze Cooling Timeline for ${f.short}` },
      { id: "ice-bath-rapid-chill-for-large-pots", kw: "ice bath rapid chill before portioning", title: (f) => `Rapid-Chill Ice Bath Protocol for ${f.short}` },
      { id: "avoiding-freezer-temp-spike-load-limit", kw: "max warm load limit to keep freezer at 0F", title: (f) => `Preventing Freezer Temp Spikes Loading ${f.short}` },
      { id: "fast-freezing-smaller-ice-crystals-texture", kw: "fast freeze crystal size and texture science", title: (f) => `Fast-Freeze Science: Better ${f.short} Texture` },
      { id: "eliminating-freezer-burn-air-pockets", kw: "stopping freezer burn and dehydration spots", title: (f) => `Zero Freezer Burn: Packing ${f.short} Airtight` },
      { id: "overnight-fridge-thaw-hours-by-thickness", kw: "fridge thawing hours by container thickness", title: (f) => `Fridge Thaw Hours by Thickness for ${f.short}` },
      { id: "fridge-shelf-space-needed-for-thawing", kw: "refrigerator shelf space needed to thaw batches", title: (f) => `Fridge Shelf Space Math to Thaw ${f.short}` },
      { id: "cold-water-vs-microwave-thaw-safety", kw: "cold water bath vs microwave defrost safety", title: (f) => `Safe Cold-Water vs Microwave Thaw for ${f.short}` },
      { id: "reheating-from-frozen-oven-and-stovetop", kw: "reheating straight from frozen temperature guide", title: (f) => `Reheating ${f.short} Straight From Frozen Safely` },
      { id: "preventing-separation-and-grainy-texture", kw: "preventing oil and dairy separation on thaw", title: (f) => `Stop Grainy Separation When Thawing ${f.short}` },
      { id: "safe-refreezing-rules-after-fridge-thaw", kw: "USDA refreezing rules after fridge thawing", title: (f) => `Can You Safely Refreeze Thawed ${f.short}?` },
      { id: "power-outage-48-hour-full-freezer-thermal-mass", kw: "power outage thermal mass safety window", title: (f) => `Power Outage Survival Window for Frozen ${f.short}` },
      { id: "peak-flavor-window-vs-safe-storage-limit", kw: "peak flavor months vs safe indefinite freeze", title: (f) => `Peak Flavor vs Safety Timeline for Frozen ${f.short}` },
      { id: "drip-tray-containment-during-fridge-thaw", kw: "preventing condensation drips while thawing", title: (f) => `Drip-Free Fridge Thawing Setup for ${f.short}` },
    ];
    let count = 0;
    for (const f of foods) {
      for (const st of scienceTopics) {
        if (count >= 160) break;
        const ok = pushUnique(
          "food-expansion-thawing-safety",
          `${f.id}-${st.id}`,
          `${f.label.toLowerCase()} ${st.kw}`,
          st.title(f),
          `Food-safety and thermal-expansion guide for ${f.label.toLowerCase()} covering ${st.kw}, headspace measurements, and safe family thawing logistics.`,
          `cooling racks and freezer thermometer for ${f.short}`,
          [`freezer expansion headspace`, `safe batch cooling`, `thawing ${f.short.toLowerCase()}`, `prevent freezer burn`]
        );
        if (ok) count++;
      }
    }
  }

  return out;
}

const infoSeeds = buildInformationalSeeds();
const allRaw = [
  ...TRANSACTIONAL_SEEDS.map((t) => ({ ...t, type: "transactional" })),
  ...infoSeeds.map((i) => ({ ...i, type: "informational" })),
];

// Group by cluster to wire 100% orphan-free internal interlinking
const byCluster = new Map();
for (const item of allRaw) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, { tx: [], info: [] });
  const bucket = byCluster.get(item.cluster);
  if (item.type === "transactional") bucket.tx.push(item);
  else bucket.info.push(item);
}

const finalPlan = allRaw.map((item, idx) => {
  const bucket = byCluster.get(item.cluster);
  const related = [];

  if (item.type === "transactional") {
    const txIdx = bucket.tx.findIndex((x) => x.slug === item.slug);
    for (let step = 1; step <= 2 && bucket.tx.length > 1; step++) {
      const peer = bucket.tx[(txIdx + step) % bucket.tx.length];
      if (peer && peer.slug !== item.slug && !related.includes(peer.slug)) related.push(peer.slug);
    }
    for (let step = 0; step < 3 && bucket.info.length > 0; step++) {
      const infoPeer = bucket.info[(txIdx * 5 + step) % bucket.info.length];
      if (infoPeer && !related.includes(infoPeer.slug)) related.push(infoPeer.slug);
    }
  } else {
    const infoIdx = bucket.info.findIndex((x) => x.slug === item.slug);
    // Link every informational article to 2 transactional items in its cluster
    for (let step = 0; step < 2 && bucket.tx.length > 0; step++) {
      const txPeer = bucket.tx[(infoIdx + step) % bucket.tx.length];
      if (txPeer && !related.includes(txPeer.slug)) related.push(txPeer.slug);
    }
    // Ring-link to next 3 sibling informational items -> guarantees in-degree >= 3 for EVERY informational URL!
    for (let step = 1; step <= 3 && bucket.info.length > 1; step++) {
      const nextPeer = bucket.info[(infoIdx + step) % bucket.info.length];
      if (nextPeer && nextPeer.slug !== item.slug && !related.includes(nextPeer.slug)) {
        related.push(nextPeer.slug);
      }
    }
  }

  return {
    id: idx + 1,
    type: item.type,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary:
      item.type === "transactional"
        ? `Commercial buyer comparison for ${item.primaryKeyword} with real outer dimensions, cold-rating specs, pros/cons, and Amazon CTAs.`
        : `Educational volumetric planning and step-by-step guide answering ${item.primaryKeyword} with exact container math and tables.`,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: related,
    amazonProductFocus: item.amazonProductFocus,
    targetWords: item.type === "transactional" ? "1200-1800" : "900-1300",
    minWords: item.type === "transactional" ? 1100 : 850,
    requiresImage: item.type === "transactional",
    uniqueVisualBrief: item.type === "transactional" ? item.uniqueVisualBrief : null,
    status: "pending",
  };
});

// Write as valid JSON array with 1 compact line per object
const lines = finalPlan.map((obj, idx) => JSON.stringify(obj) + (idx < finalPlan.length - 1 ? "," : ""));
fs.writeFileSync(OUT_PATH, "[\n" + lines.join("\n") + "\n]\n");

const txTotal = finalPlan.filter((x) => x.type === "transactional").length;
const infoTotal = finalPlan.filter((x) => x.type === "informational").length;
console.log(`Built ${OUT_PATH}: ${finalPlan.length} total (${txTotal} transactional, ${infoTotal} informational).`);
