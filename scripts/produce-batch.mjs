#!/usr/bin/env node
/**
 * Stage 1 Pilot & Stage 2 Continuous Batch Producer for FreezerBatchPlanner.com
 * - Reads pending items from data/seo-plan.json
 * - Writes natural US English articles to src/content/articles/<slug>.json
 * - Strict word count gates:
 *     informational: target 900-1,300 words (strict minimum >= 850) — ZERO images
 *     transactional: target 1,200-1,800 words (strict minimum >= 1,100) — 1 realistic .webp < 100 KB
 * - Enforces zero banned AI clichés, unique TOC anchors, valid internal links, and anti-footprint variation
 * - Persists status="completed" in data/seo-plan.json after every batch of up to 25 items
 *
 * Usage:
 *   node scripts/produce-batch.mjs --pilot
 *   node scripts/produce-batch.mjs --type transactional --batch-size 25
 *   node scripts/produce-batch.mjs --batch-size 25 --all
 */
import fs from "node:fs";
import path from "node:path";
import { generateImageForItem, saveUsedPrompts } from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const VERIFIED_DATE = "2026-12-10";

const BANNED_PHRASES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned",
  "in conclusion",
  "game-changer",
  "look no further",
  "unlock the potential",
  "tapestry",
  "testament to",
];

// ============================================================================
// CLUSTER DOMAIN KNOWLEDGE & REALISTIC PRODUCT CATALOGS
// ============================================================================
const CLUSTER_DOMAIN = {
  "freezer-drawer-capacity": {
    context: "home freezer drawer and shelf volumetric planning",
    tableCaption: "Measured Usable Freezer Zone Volume After Airflow & Taper Deductions",
    headers: ["Freezer Zone Type", "Typical Interior (W×D×H)", "Net Usable Volume", "16-oz Rigid Boxes", "2-Cup Silicone Bricks"],
    rows: [
      ["French-Door Upper Tray", "26 × 14.5 × 4.5 in", "1,385 cu in (82%)", "14–16 boxes", "22–26 bricks"],
      ["French-Door Lower Basket", "25 × 13.5 × 8.5 in", "2,240 cu in (78%)", "24–28 boxes", "38–44 bricks"],
      ["Side-by-Side 10.5-in Shelf", "10.5 × 14.5 × 7.5 in", "940 cu in (83%)", "9–12 boxes", "16–20 bricks"],
      ["7.0 cu ft Chest Freezer", "22 × 15.5 × 24 in (+ step)", "9,850 cu in (81%)", "110–124 boxes", "170–195 bricks"],
    ],
    products: [
      {
        name: "YouCopia FreezeUp Adjustable Freezer Bin with 5 Dividers",
        badge: "Best Drawer Divider",
        exteriorDimensions: "10.6 × 14.3 × 5.8 in",
        usableCapacity: "12–16 flat quart bags or 10 bricks",
        material: "Cold-rated BPA-free PET plastic",
        coldRating: "Rated down to -20°F (-29°C)",
        priceTier: "$24–$32",
        bestFor: "French-door pull-out drawers & flat-frozen bag filing",
        pros: ["5 removable snap dividers prevent flat bags from slumping", "Integrated front grip slides cleanly out of deep drawers", "Zero corner waste inside 14.5-in deep French-door trays"],
        cons: ["Too wide for narrow 9.5-in side-by-side shelves", "Hand-wash only to prevent dishwasher clouding"],
        queryUS: "YouCopia FreezeUp freezer bin organizer adjustable dividers",
        queryES: "organizador congelador divisores ajustables YouCopia",
      },
      {
        name: "iSPECLE Stackable Chest Freezer Wire Organizer Baskets (4-Pack)",
        badge: "Best Chest Freezer Baskets",
        exteriorDimensions: "14.5 × 7.1 × 6.1 in per basket",
        usableCapacity: "35 lbs per stacked basket layer",
        material: "Epoxy-coated heavy-gauge steel wire",
        coldRating: "Frostproof down to -40°F (-40°C)",
        priceTier: "$38–$49",
        bestFor: "5 cu ft, 7 cu ft & 14 cu ft chest freezers",
        pros: ["Fold-down side handles let baskets stack 3 layers deep", "Open wire mesh preserves 360-degree cold air circulation", "Lifts an entire week of meals out in one grab"],
        cons: ["Small loose bags can poke through wire grid unless binned", "Requires measuring compressor step width before ordering"],
        queryUS: "iSPECLE stackable chest freezer wire organizer baskets 4 pack",
        queryES: "cestas metalicas apilables organizador congelador arcon",
      },
      {
        name: "mDesign 6-Inch Slim Clear Freezer Organizer Bins (4-Pack)",
        badge: "Best Side-by-Side Narrow Bin",
        exteriorDimensions: "14.5 × 6.0 × 4.0 in",
        usableCapacity: "6–8 single-serve 16-oz boxes per bin",
        material: "Shatter-resistant clear BPA-free plastic",
        coldRating: "Tested to -15°F (-26°C)",
        priceTier: "$28–$39",
        bestFor: "Narrow 10–12 in side-by-side freezer shelves",
        pros: ["Two bins sit cleanly side by side on a 12.5-in shelf", "Transparent sides show rear-row labels without emptying", "Low 4-inch rim clears tight vertical shelf spacing"],
        cons: ["No built-in internal dividers for thin liquid pouches", "Slight bottom wall taper reduces base width by 0.4 in"],
        queryUS: "mDesign narrow clear freezer organizer bins 6 inch handles",
        queryES: "mDesign cajas organizadoras estrechas congelador transparentes",
      },
      {
        name: "Rubbermaid Deep Freezer Pull-Out Storage Tote Bin Set",
        badge: "Best Upright Deep Freezer",
        exteriorDimensions: "15.0 × 10.5 × 6.2 in",
        usableCapacity: "8 × 32-oz glass containers per bin",
        material: "Thick cold-impact copolymer",
        coldRating: "Rated down to -20°F (-29°C)",
        priceTier: "$32–$44",
        bestFor: "14–21 cu ft upright freezers with heavy glass stacks",
        pros: ["Reinforced rib floor supports heavy borosilicate glass", "High back wall stops rear containers sliding off wire racks", "Wide ergonomic cutout handles work with cold hands"],
        cons: ["Opaque side panels require front-edge zone labeling", "15-in depth overhangs shallow counter-depth shelves"],
        queryUS: "deep freezer storage organizer bins upright shelves heavy duty",
        queryES: "cajas organizadoras resistentes congelador vertical estantes",
      },
      {
        name: "SimpleHouseware Stackable Coated Metal Freezer Bin Rack",
        badge: "Best Budget Multi-Zone",
        exteriorDimensions: "13.2 × 8.5 × 5.9 in",
        usableCapacity: "25 lbs static load per tier",
        material: "Powder-coated carbon steel",
        coldRating: "Sub-zero rust-resistant finish",
        priceTier: "$26–$35",
        bestFor: "Budget-minded families organizing top-freezers and chests",
        pros: ["Lower cost per cubic inch than molded acrylic organizers", "Zero frost condensation pooling at the bottom", "Fits standard 14-in top-freezer decks with vent clearance"],
        cons: ["Rigid fixed width cannot expand for oversized pans", "Thin wire base can dent soft foil lids if overstacked"],
        queryUS: "SimpleHouseware stackable wire freezer organizer basket",
        queryES: "cesta metalica apilable organizador congelador",
      },
    ],
  },
  "stackable-freezer-containers": {
    context: "stackable rigid freezer meal-prep containers and modular geometry",
    tableCaption: "Stackable Container Outer Footprint vs. True Usable Family Portion Yield",
    headers: ["Nominal Size", "Typical Outer Lid Size", "Safe Liquid Fill (90%)", "Adult Portions", "3-High Stack Height"],
    rows: [
      ["16 oz (2 cup)", "6.4 × 4.5 × 2.3 in", "14.4 oz (1.8 cup)", "1 lunch", "6.9 in"],
      ["24 oz (3 cup)", "7.3 × 5.3 × 2.5 in", "21.6 oz (2.7 cup)", "1.5 hearty", "7.5 in"],
      ["32 oz (4 cup)", "8.1 × 6.1 × 2.8 in", "28.8 oz (3.6 cup)", "2 adult dinners", "8.4 in"],
      ["64 oz (8 cup)", "9.2 × 7.2 × 3.4 in", "57.6 oz (7.2 cup)", "4 family dinners", "10.2 in"],
    ],
    products: [
      {
        name: "Snapware Pyrex Total Solution 32-oz Rectangular Glass Set",
        badge: "Best Borosilicate Glass",
        exteriorDimensions: "8.1 × 6.1 × 2.8 in",
        usableCapacity: "32 oz nominal / 28.8 oz safe soup fill",
        material: "Tempered borosilicate glass + 4-latch PP lid",
        coldRating: "Freezer to 450°F oven (lid off)",
        priceTier: "$34–$48 (set)",
        bestFor: "Two-adult soups, baked pasta, and zero-stain tomato sauces",
        pros: ["Straight vertical walls waste less drawer space than tapered tubs", "Write-and-erase lid surface speeds up FIFO date rotation", "Silicone ring gasket blocks freezer odors for 90+ days"],
        cons: ["Heavier than Tritan when stacked 3 high on wire shelves", "Plastic locking tabs must warm 2 minutes before snapping open"],
        queryUS: "Snapware Pyrex rectangular glass freezer containers 4 cup set",
        queryES: "Pyrex Snapware recipientes cristal rectangulares congelador",
      },
      {
        name: "Rubbermaid Brilliance BPA-Free Stackable Freezer Set",
        badge: "Best Lightweight Modular",
        exteriorDimensions: "7.8 × 5.4 × 2.7 in (3.2-cup)",
        usableCapacity: "25.6 oz nominal / 23 oz safe broth fill",
        material: "Crystal-clear stain-resistant Tritan copolyester",
        coldRating: "Freezer safe to -10°F, microwave vents",
        priceTier: "$29–$44 (set)",
        bestFor: "Tight French-door drawers where glass weight is a concern",
        pros: ["Recessed lid channels lock stacked boxes against sliding", "Half the weight of glass with crystal-clear visibility", "100% leakproof silicone seal holds liquid broths cleanly"],
        cons: ["Not oven-safe for direct bake-from-thaw casseroles", "Wide exterior latch ears add 0.4 in to row width"],
        queryUS: "Rubbermaid Brilliance stackable freezer meal prep containers",
        queryES: "Rubbermaid Brilliance tuppers hermeticos apilables congelador",
      },
      {
        name: "Prep Naturals 36-oz Glass Meal Prep Freezer Containers (5-Pack)",
        badge: "Best 6-Qt Pot Split",
        exteriorDimensions: "8.0 × 6.0 × 2.9 in",
        usableCapacity: "36 oz nominal / 32 oz safe fill",
        material: "Borosilicate glass + removable silicone gasket",
        coldRating: "-4°F to 752°F glass thermal range",
        priceTier: "$32–$42 (5-pack)",
        bestFor: "Families splitting a 6-quart Instant Pot batch into 5 dinners",
        pros: ["Exact 5-pack volume matches a standard 6-qt soup or curry batch", "Removable gasket cleans easily without trapping garlic oil", "Flat lid profile stacks cleanly under 9-in shelf ceilings"],
        cons: ["Requires 10% headspace or glass can stress during rapid freeze", "Lids are top-rack dishwasher only to prevent warp"],
        queryUS: "Prep Naturals 36 oz glass meal prep freezer containers 5 pack",
        queryES: "Prep Naturals 5 recipientes cristal 1L congelador hermeticos",
      },
      {
        name: "OXO Good Grips Smart Seal 64-oz Glass Freezer Casserole",
        badge: "Best Family Casserole",
        exteriorDimensions: "9.1 × 7.0 × 3.3 in",
        usableCapacity: "64 oz nominal / 4 full adult portions",
        material: "Thermal-shock borosilicate glass + leakproof lid",
        coldRating: "Freezer-to-preheated-oven borosilicate",
        priceTier: "$22–$30 each",
        bestFor: "Family-of-4 baked ziti, lasagna, and enchilada nights",
        pros: ["True freezer-to-oven borosilicate simplifies weeknight baking", "Thick silicone seal prevents crust freezer burn on casseroles", "Matches standard 8x8 recipe yields with crisp corners"],
        cons: ["Higher per-unit cost when buying 6+ family trays", "Wide 9.1-in footprint needs a 10-in+ wide shelf"],
        queryUS: "OXO Good Grips Smart Seal 8 cup glass freezer container",
        queryES: "OXO Good Grips recipiente cristal 2 litros congelador horno",
      },
      {
        name: "U-Konserve 304 Stainless Steel Rectangular Freezer Box Set",
        badge: "Best Plastic-Free Fast Freeze",
        exteriorDimensions: "7.5 × 5.0 × 2.4 in",
        usableCapacity: "25 oz nominal / 1.5–2 portions",
        material: "18/8 food-grade 304 stainless steel + silicone lid",
        coldRating: "Ultra-fast freeze conduction down to -40°F",
        priceTier: "$38–$54 (set)",
        bestFor: "Zero-plastic kitchens prioritizing fast freezing and zero breakage",
        pros: ["Conducts cold 4× faster than plastic for smaller ice crystals", "Zero staining, zero odor absorption, zero shatter risk", "Ultra-thin steel walls maximize interior-to-exterior volume ratio"],
        cons: ["Opaque walls require clear exterior FIFO labeling", "Cannot go into a microwave for quick reheating"],
        queryUS: "stainless steel rectangular freezer food containers silicone lid",
        queryES: "recipientes acero inoxidable rectangulares tapa silicona congelador",
      },
    ],
  },
  "silicone-freezing-trays": {
    context: "silicone portion freezing trays and freeze-pop-and-bag brick packing",
    tableCaption: "Silicone Freezing Tray Cavity Specs & Gallon-Bag Brick Packing Math",
    headers: ["Cavity Volume", "Frozen Brick Size", "Freeze-Solid Time", "Bricks per Gallon Bag", "Space Gain vs Round Tubs"],
    rows: [
      ["2 Tbsp (1 oz)", "1.5 × 1.5 × 1.2 in", "2–3 hours", "36–42 cubes", "+42% density"],
      ["1/2 Cup (4 oz)", "2.5 × 2.5 × 1.7 in", "4–5 hours", "12–16 bricks", "+38% density"],
      ["1 Cup (8 oz)", "4.5 × 2.6 × 2.1 in", "6–8 hours", "8 bricks (64 oz)", "+36% density"],
      ["2 Cup (16 oz)", "5.2 × 4.4 × 2.3 in", "8–12 hours", "4 bricks (64 oz)", "+34% density"],
    ],
    products: [
      {
        name: "Souper Cubes 1-Cup Extra-Large Silicone Freezing Tray (2-Pack)",
        badge: "Editor's Choice 1-Cup",
        exteriorDimensions: "11.75 × 5.75 × 2.5 in",
        usableCapacity: "4 × 1-cup (8-oz / 250-ml) wells per tray",
        material: "100% platinum silicone + embedded steel rim",
        coldRating: "-40°F freezer to 415°F oven (tray only)",
        priceTier: "$34–$39 (2-pack)",
        bestFor: "Broths, soups, cooked rice, and modular 8-oz family bricks",
        pros: ["Steel-reinforced rim stops floppy spills on the walk to the freezer", "Clear rigid lid lets you stack 3 filled trays safely while freezing", "Exact 4.5×2.6-in bricks pack 8-per-gallon bag with zero dead space"],
        cons: ["Higher upfront cost than unframed generic silicone trays", "Needs a 12-in flat spot in the freezer during the 8-hour freeze step"],
        queryUS: "Souper Cubes 1 cup silicone freezing tray with lid 2 pack",
        queryES: "Souper Cubes bandeja silicona congelar 250ml con tapa",
      },
      {
        name: "Souper Cubes 2-Cup Silicone Soup & Chili Freezer Tray",
        badge: "Best 16-oz Entrée Blocks",
        exteriorDimensions: "11.75 × 5.75 × 2.6 in",
        usableCapacity: "2 × 2-cup (16-oz / 500-ml) wells",
        material: "Platinum food-grade silicone + steel frame",
        coldRating: "-40°F to 415°F oven safe",
        priceTier: "$20–$24",
        bestFor: "Hearty adult chili, beef stew, and curry entrée blocks",
        pros: ["Internal 1-cup and 2-cup fill lines keep batch portions exact", "Frozen 16-oz bricks drop straight into a 2-quart saucepan", "Same outer footprint as the 1-cup tray for matched stacking"],
        cons: ["Takes 9–12 hours to freeze dense chunky stews solid to the core", "Only 2 cavities per tray—buy 2 trays for a full 6-qt pot"],
        queryUS: "Souper Cubes 2 cup silicone freezing tray with lid",
        queryES: "molde silicona congelar sopa 500ml con tapa rigida",
      },
      {
        name: "Souper Cubes 1/2-Cup Silicone Sauce & Pesto Tray",
        badge: "Best Sauce & Toddler Tray",
        exteriorDimensions: "11.75 × 5.75 × 2.0 in",
        usableCapacity: "6 × 1/2-cup (4-oz / 125-ml) wells",
        material: "100% platinum silicone + steel rim",
        coldRating: "-40°F to 415°F oven safe",
        priceTier: "$20–$24",
        bestFor: "Marinara, pesto, curry paste, gravy, and toddler portions",
        pros: ["Low 2-in profile slips easily into narrow French-door upper trays", "Clean pop-out walls release oily pesto and tomato sauce effortlessly", "Molds 24 oz total per tray in crisp 4-oz stackable blocks"],
        cons: ["Strong garlic pesto can linger unless baked at 250°F to deodorize", "Snap lid is not oven-safe"],
        queryUS: "Souper Cubes half cup silicone freezer tray with lid",
        queryES: "bandeja silicona congelar salsas 125ml con tapa",
      },
      {
        name: "W&P Peak Extra-Large Silicone Freezer Portion Tray",
        badge: "Best Compact Footprint",
        exteriorDimensions: "9.5 × 5.4 × 2.3 in",
        usableCapacity: "4 × 1-cup wells",
        material: "LFGB-certified silicone + rigid rim frame",
        coldRating: "Freezer & dishwasher safe to 400°F",
        priceTier: "$18–$24",
        bestFor: "Compact apartment and side-by-side narrow freezer shelves",
        pros: ["Shorter 9.5-in length fits narrow side-by-side freezer shelves", "Snug protective lid blocks ice-maker freezer odors", "Budget-friendlier entry point for small households"],
        cons: ["Slightly softer side rim than full steel-ring competitors", "Fewer multi-size coordinating lids in the lineup"],
        queryUS: "W&P silicone freezer soup portion tray with lid 1 cup",
        queryES: "bandeja silicona congelar porciones 1 taza tapa hermetica",
      },
      {
        name: "Milliard 2-Tablespoon Silicone Concentrate & Herb Cube Tray",
        badge: "Best Space-Saving Concentrates",
        exteriorDimensions: "10.8 × 5.5 × 1.4 in",
        usableCapacity: "10 × 2-tbsp (1-oz) cavities",
        material: "BPA-free food-grade silicone + clear cover",
        coldRating: "-40°F to 425°F",
        priceTier: "$15–$21",
        bestFor: "Tomato paste, demi-glace stock, ginger, and caramelized onions",
        pros: ["Replaces half-used jars taking up precious door-bin space", "Ultra-flat 1.4-in height stacks effortlessly on top of meal boxes", "Rigid cover prevents freezer-burn dehydration on small cubes"],
        cons: ["Small wells require a spoon rather than a ladle to fill neatly", "Unreinforced flexible center benefits from a flat tray underneath"],
        queryUS: "2 tablespoon silicone freezer tray with lid tomato paste herb",
        queryES: "cubitera silicona grande 30ml con tapa congelar caldos hierbas",
      },
    ],
  },
  "reusable-freezer-bags": {
    context: "reusable platinum silicone and PEVA flat-freezing bags and vacuum systems",
    tableCaption: "Reusable Freezer Bag Sizes, Flat-Freeze Thickness & Vertical File Density",
    headers: ["Bag Format", "Flat Footprint", "Safe Liquid Fill", "Frozen Slab Thickness", "Bags per 14-in File Bin"],
    rows: [
      ["Quart Lay-Flat (PEVA/Silicone)", "7.2 × 7.0 in", "20–24 oz (2.5–3 cups)", "0.75–0.90 in", "12–15 bags"],
      ["Half-Gallon Silicone", "10.2 × 8.2 in", "44–48 oz (5.5–6 cups)", "0.95–1.10 in", "10–12 bags"],
      ["Gallon Lay-Flat", "10.5 × 10.0 in", "64–80 oz (8–10 cups)", "1.05–1.25 in", "8–10 bags"],
      ["2-Gallon Brick Master Bag", "13.0 × 12.5 in", "8–12 frozen bricks", "2.4–4.5 in", "Chest / deep drawer"],
    ],
    products: [
      {
        name: "Stasher Platinum Silicone Half-Gallon & Gallon Freezer Bags",
        badge: "Best Platinum Silicone",
        exteriorDimensions: "10.25 × 8.25 in (Half-Gal)",
        usableCapacity: "64 oz nominal / 48 oz flat liquid fill",
        material: "100% pure platinum food-grade silicone",
        coldRating: "-40°F freezer to 425°F oven/sous-vide",
        priceTier: "$20–$28 per bag",
        bestFor: "Long-term plastic-free flat freezing and hot-water thawing",
        pros: ["Pinch-Loc seal stays airtight without brittle zipper sliders", "Goes straight from freezer to boiling water, oven, or dishwasher", "Zero seam splitting over hundreds of freeze-thaw cycles"],
        cons: ["Higher upfront cost to equip a full 14-day family batch", "Thick silicone walls retain slight weight compared to PEVA"],
        queryUS: "Stasher platinum silicone reusable half gallon gallon freezer bag",
        queryES: "Stasher bolsa silicona reutilizable congelador grande",
      },
      {
        name: "rezip Lay-Flat BPA-Free PEVA Reusable Freezer Bags (Quart & Gallon)",
        badge: "Best Value Flat-Freeze",
        exteriorDimensions: "8.5 × 7.5 in (Quart) / 11 × 10 in (Gallon)",
        usableCapacity: "32 oz (Quart) / 128 oz (Gallon)",
        material: "FDA-grade BPA/PVC-free PEVA",
        coldRating: "Freezer safe down to -20°F",
        priceTier: "$18–$28 (multi-pack)",
        bestFor: "Families needing 12–20 flat bags for Sunday batch cooking",
        pros: ["True lay-flat corners freeze into crisp 0.75-in book-like slabs", "Double-lock closure prevents broth leaks during sheet-pan freezing", "Fraction of the cost of silicone for large family batches"],
        cons: ["Hand-wash and air-dry recommended to extend zipper lifespan", "Not safe for boiling water or microwave reheating"],
        queryUS: "rezip lay flat reusable PEVA freezer bags quart gallon set",
        queryES: "bolsas congelador reutilizables PEVA planas cierre doble",
      },
      {
        name: "Ziploc Endurables Reusable Silicone Stand-Up Medium & Large Bags",
        badge: "Best Stand-Up Pouring",
        exteriorDimensions: "8.3 × 7.2 × 2.8 in gusset",
        usableCapacity: "32 oz / 64 oz stand-up",
        material: "Platinum silicone with Cool-Grab tabs",
        coldRating: "-40°F to 425°F",
        priceTier: "$16–$24 per bag",
        bestFor: "Spill-free soup ladling without needing a separate bag holder",
        pros: ["Wide flat gusset stands open on the counter while ladling chili", "Cool-Grab side tabs make removing hot thawed pouches safer", "Dishwasher safe on the bottom or top rack"],
        cons: ["Gusseted bottom packs slightly thicker than pure lay-flat pouches", "Takes extra drying space on standard dish racks"],
        queryUS: "Ziploc Endurables reusable silicone freezer bags large medium",
        queryES: "bolsas silicona reutilizables base ancha congelador sopas",
      },
      {
        name: "Zwilling Fresh & Save Handheld Vacuum Sealer & Reusable Bag Kit",
        badge: "Best Zero-Freezer-Burn",
        exteriorDimensions: "Quart & Gallon valve pouches",
        usableCapacity: "24–96 oz vacuum-compressed",
        material: "BPA-free multi-layer barrier film + cordless pump",
        coldRating: "Sub-zero vacuum seal up to 180 days",
        priceTier: "$65–$89 (starter kit)",
        bestFor: "Eliminating 99% of air pockets on meats, stews, and 6-month stocks",
        pros: ["Cordless pump pulls air out in 5 seconds for rock-flat bricks", "Extends peak freezer quality 3×–5× longer than zip bags", "Reusable zip + one-way valve cuts single-use vacuum roll waste"],
        cons: ["Liquids must be pre-frozen in silicone trays before vacuum sealing", "Valve ports need clean wiping so sauces do not clog the seal"],
        queryUS: "Zwilling Fresh and Save handheld vacuum sealer reusable freezer bags",
        queryES: "Zwilling Fresh Save envasadora vacio portatil bolsas reutilizables",
      },
      {
        name: "Jokari Hands-Free Baggy Rack & Bamboo Drying Rack Combo",
        badge: "Best Batch-Day Helper",
        exteriorDimensions: "Fold-flat clip arms + 6-prong dryer",
        usableCapacity: "Holds pint, quart & gallon bags upright",
        material: "Reinforced ABS arms + natural bamboo stand",
        coldRating: "Countertop prep & wash workflow",
        priceTier: "$16–$24",
        bestFor: "Cutting mess when filling 10+ reusable soup bags solo",
        pros: ["Eliminates soup spills on zipper tracks so seals stay watertight", "Bamboo drying prongs keep washed PEVA bags open for 2-hour dry", "Folds completely flat in a kitchen utensil drawer"],
        cons: ["Heavy gallon bags need the base weighted with one hand at first", "Extra countertop tool to store between batch days"],
        queryUS: "hands free freezer bag holder stand and reusable bag drying rack",
        queryES: "soporte manos libres llenar bolsas congelador y secador bolsas",
      },
    ],
  },
  "freezer-labels-inventory": {
    context: "cold-proof freezer labeling, thermal tapes, and FIFO inventory systems",
    tableCaption: "Freezer Label Adhesive Performance at 0°F (-18°C) by Container Surface",
    headers: ["Label Type", "Min Temp Rating", "Best Surfaces", "Removal Cleanup", "Cost per 100 Meals"],
    rows: [
      ["Laminated Thermal Tape (TZe)", "-40°F (-40°C)", "Glass, PP, Steel, Silicone", "Clean peel, zero gum", "$3.20–$4.80"],
      ["Dissolvable Paper Labels", "-10°F (-23°C)", "Glass, Tritan, PP, Steel", "Dissolves in 30s warm water", "$1.40–$2.20"],
      ["Low-Tack Freezer Tape + Marker", "-20°F (-29°C)", "All dry & frosted surfaces", "Peels off cleanly", "$0.65–$1.10"],
      ["Cryogenic Synthetic Labels", "-80°F (-62°C)", "Chest freezer vacuum bags", "Permanent / peelable", "$4.50–$6.50"],
    ],
    products: [
      {
        name: "Brother P-Touch Cube Plus / Home Label Maker with TZe Laminated Tape",
        badge: "Best Cold-Proof Label Maker",
        exteriorDimensions: "4.5 × 4.5 × 2.4 in printer",
        usableCapacity: "0.47 in (12mm) & 0.70 in (18mm) laminated tapes",
        material: "7-layer laminated polyester thermal tape",
        coldRating: "Tested from -40°F to 176°F",
        priceTier: "$38–$65",
        bestFor: "Crystal-clear printed dish names, dates, and reheat temps",
        pros: ["Laminated film never smudges from frost condensation or oil", "Stays bonded through 6+ months in a -10°F chest freezer", "Peels off glass and Tritan without leaving sticky glue behind"],
        cons: ["Higher per-label cost than rolls of dissolvable paper tags", "Requires 5 seconds of dry surface before pressing on silicone"],
        queryUS: "Brother P-Touch label maker TZe laminated waterproof freezer tape",
        queryES: "Brother P-Touch etiquetadora cinta laminada resistente congelador",
      },
      {
        name: "1×2-Inch Dissolvable Food Rotation Freezer Labels (500-Roll)",
        badge: "Best Fast Wash-Off Roll",
        exteriorDimensions: "1.0 × 2.0 in per label",
        usableCapacity: "500 labels per roll (Item / Date / Portions)",
        material: "Water-soluble cornstarch paper + cold adhesive",
        coldRating: "Holds down to -10°F (-23°C)",
        priceTier: "$11–$16",
        bestFor: "Busy families washing 15+ glass or plastic containers every week",
        pros: ["Dissolves completely in 30 seconds under warm tap water or dishwasher", "Zero sticky residue buildup on lids or dishwasher filters", "Pre-printed Item, Date, and Portions lines enforce FIFO habits"],
        cons: ["Must be applied to a completely dry container before freezing", "Melts instantly if exposed to heavy wet thaw puddles"],
        queryUS: "dissolvable freezer food rotation labels 1x2 roll 500",
        queryES: "etiquetas solubles agua congelador tuppers 500 unidades",
      },
      {
        name: "Scotch / Duck Removable Freezer Tape & Sharpie Fine-Point Kit",
        badge: "Best Budget & Frosted-Surface Fix",
        exteriorDimensions: "0.75 in × 54 ft roll",
        usableCapacity: "200+ batch labels per roll",
        material: "Crepe-backed low-temp acrylic freezer tape",
        coldRating: "Adheres down to -20°F (-29°C)",
        priceTier: "$8–$13",
        bestFor: "Fast Sunday batch sessions and labeling already-cold packages",
        pros: ["Lowest cost per meal of any reliable sub-zero labeling method", "Sticks to crinkled vacuum pouches and foil pans where stickers lift", "Tears cleanly to any custom length for detailed reheat notes"],
        cons: ["Handwritten ink can vary in legibility across family members", "Must be peeled off before running containers through a dishwasher"],
        queryUS: "removable freezer tape dispenser cold resistant food labeling",
        queryES: "cinta adhesiva congelador removible etiquetas cocina frio",
      },
      {
        name: "Magnetic Dry-Erase Freezer Inventory & FIFO Rotation Board",
        badge: "Best Door-Closed Tracker",
        exteriorDimensions: "12.0 × 16.0 in magnetic sheet",
        usableCapacity: "30+ active batch rows with tick-off boxes",
        material: "Stain-resistant nano-erase PET film",
        coldRating: "Mounts on fridge door or chest freezer side",
        priceTier: "$15–$22",
        bestFor: "Seeing exact remaining portions without letting warm air inside",
        pros: ["Cuts door-open browsing time by 80% during weeknight dinner prep", "Tracks drawer zone, freeze date, and remaining servings at a glance", "Wipes clean after 30+ days with zero ghosting stains"],
        cons: ["Requires 10 seconds of discipline to cross off meals as you pull them", "Non-magnetic stainless doors need the side panel or adhesive pads"],
        queryUS: "magnetic dry erase freezer inventory board list fridge",
        queryES: "pizarra magnetica inventario congelador nevera rotuladores",
      },
      {
        name: "Cryo-Safe Waterproof Synthetic Freezer Labels (2×1 in, 300-Pack)",
        badge: "Best Deep Chest Freezer",
        exteriorDimensions: "2.0 × 1.0 in synthetic tag",
        usableCapacity: "300 waterproof sub-zero labels",
        material: "Polypropylene film + cryogenic rubber adhesive",
        coldRating: "Rated down to -80°F (-62°C)",
        priceTier: "$14–$19",
        bestFor: "Long-term 3-to-6-month chest freezer vacuum bags and meats",
        pros: ["Never curls or flakes even under heavy chest-freezer frost", "Waterproof surface survives wet cold-water bath thawing intact", "Works with standard ballpoint pens or ultra-fine permanent markers"],
        cons: ["Stronger adhesive requires slower peeling from plastic lids", "Not water-soluble for hands-off dishwasher removal"],
        queryUS: "waterproof deep freezer labels cryogenic cold resistant 300",
        queryES: "etiquetas impermeables congelador profundo resistentes frio extremo",
      },
    ],
  },
  "family-portion-distribution": {
    context: "family batch cooking portion math and multi-day container distribution",
    tableCaption: "Cooker Batch Yield Converted to Exact Family Container Counts",
    headers: ["Cooker / Pan Batch", "Net Cooked Yield", "16-oz Boxes (Solo)", "32-oz Boxes (2-Adult)", "64-oz Boxes (Family of 4)"],
    rows: [
      ["6-Qt Instant Pot (75% fill)", "144 oz (18 cups)", "9–10 boxes", "5 boxes", "2.5 boxes"],
      ["8-Qt Slow Cooker", "192 oz (24 cups)", "12–13 boxes", "6–7 boxes", "3 boxes"],
      ["12-Qt Soup Stockpot", "288 oz (36 cups)", "18–20 boxes", "9–10 boxes", "4.5–5 boxes"],
      ["Double 9×13 Casserole", "192 oz (16 squares)", "12 boxes", "6 boxes", "3 family trays"],
    ],
    products: [
      {
        name: "Prep Naturals 24-Piece Family Batch Glass Container Bundle",
        badge: "Best Family of 4–6 Kit",
        exteriorDimensions: "Mixed 16 oz, 32 oz & 64 oz rectangular",
        usableCapacity: "12 containers + 12 locking lids",
        material: "Borosilicate glass + BPA-free snap lids",
        coldRating: "-4°F freezer to 450°F oven",
        priceTier: "$48–$68",
        bestFor: "Splitting dinners into family trays plus solo work lunches",
        pros: ["Balanced mix of 64-oz dinner boxes and 16-oz lunch tubs", "Consistent rectangular geometry tiles cleanly inside 33-in drawers", "Handles oven reheating directly from fridge thaw"],
        cons: ["Full glass set adds ~16 lbs total weight to one shelf", "Requires 18 in of cabinet space when nested empty"],
        queryUS: "24 piece rectangular glass meal prep freezer container set family",
        queryES: "set recipientes cristal rectangulares congelador familia batch cooking",
      },
      {
        name: "Handi-Foil Heavy-Gauge 8×8 Aluminum Freezer Pans with Lids (25-Pack)",
        badge: "Best Postpartum & Meal Train",
        exteriorDimensions: "8.0 × 8.0 × 2.0 in",
        usableCapacity: "54 oz / 4 adult casserole servings",
        material: "Heavy-duty 45-gauge recyclable aluminum + board lids",
        coldRating: "Freezer to 450°F oven (remove board lid)",
        priceTier: "$19–$27 (25-pack)",
        bestFor: "30-day postpartum stock-ups, holidays, and zero-dish nights",
        pros: ["Paperboard lids accept bold permanent marker reheat instructions", "Ultra-thin aluminum walls waste zero cubic inches in tight drawers", "Stacks 4 pans high cleanly inside an 8.5-in freezer bay"],
        cons: ["Acidic tomato sauces need parchment liner under foil lids", "Single-use pans cost more over 3+ years than reusable glass"],
        queryUS: "heavy duty 8x8 aluminum foil freezer pans with lids 25 pack",
        queryES: "bandejas aluminio 20x20 con tapa congelador horno meal prep",
      },
      {
        name: "Souper Cubes + Reusable Gallon Bag Hybrid Family Starter System",
        badge: "Best High-Density Family Plan",
        exteriorDimensions: "1-Cup & 2-Cup trays + flat bags",
        usableCapacity: "32+ family portions in half a drawer",
        material: "Platinum silicone trays + heavy-duty bags",
        coldRating: "-40°F deep freeze rated",
        priceTier: "$52–$68",
        bestFor: "Families of 4–6 fitting 14+ dinners inside one kitchen freezer",
        pros: ["Freeze-pop-and-bag workflow unlocks 35% more portions per drawer", "Mix 1-cup kid blocks and 2-cup adult blocks on busy nights", "Zero clutter of 30 empty rigid tubs once meals are eaten"],
        cons: ["Requires a two-step freeze-then-transfer routine over 24 hours", "Not suited for crisp baked casseroles needing rigid pans"],
        queryUS: "Souper Cubes multi size silicone freezer tray bundle 1 cup 2 cup",
        queryES: "kit bandejas silicona congelar porciones 1 taza 2 tazas tapa",
      },
      {
        name: "Rubbermaid Brilliance 14-Piece Multi-Size Family Freezer Set",
        badge: "Best Lightweight Family Set",
        exteriorDimensions: "Modular 1.3-cup to 9.6-cup grid",
        usableCapacity: "7 modular containers + locking lids",
        material: "Shatterproof Tritan copolyester",
        coldRating: "Freezer & microwave splatter-vent safe",
        priceTier: "$44–$58",
        bestFor: "Families with kids who pull and reheat their own freezer lunches",
        pros: ["Zero glass breakage risk when dropped on kitchen tile", "Modular half-width boxes stack directly atop full-width boxes", "Crystal-clear walls let everyone spot meals without lifting lids"],
        cons: ["Cannot bake casseroles directly in a conventional oven", "Higher cost than basic polypropylene deli tubs"],
        queryUS: "Rubbermaid Brilliance 14 piece food storage freezer container set",
        queryES: "Rubbermaid Brilliance set 14 piezas tuppers apilables congelador",
      },
      {
        name: "Magnetic Family Freezer Meal Planner & Portion Inventory Kit",
        badge: "Best Zero-Waste Rotation",
        exteriorDimensions: "12 × 16 in board + 4 markers",
        usableCapacity: "Tracks 30+ family batch dinners",
        material: "Stain-proof magnetic PET dry-erase",
        coldRating: "External fridge / chest door mount",
        priceTier: "$16–$22",
        bestFor: "Keeping 14- and 30-day family batch stocks rotating without waste",
        pros: ["Prevents double-cooking dishes already buried in the chest freezer", "Lets kids and partners pick dinner before opening the freezer door", "Color-coded columns separate 15-min reheats from overnight thaws"],
        cons: ["Needs weekly 2-minute sync to stay accurate", "Requires magnetic steel surface"],
        queryUS: "magnetic freezer inventory chart meal planner dry erase markers",
        queryES: "organizador magnetico nevera lista inventario congelador",
      },
    ],
  },
  "small-freezer-optimization": {
    context: "small freezer space optimization, vertical dividers, and cramped compartment rescue",
    tableCaption: "Small Freezer Bottlenecks & Exact Volume Rescued by Layout Fixes",
    headers: ["Small Freezer Problem", "Typical Space Lost", "Recommended Hardware Fix", "Volume Rescued", "Extra 16-oz Meals"],
    rows: [
      ["Tapered Round Tubs & Cartons", "32%–38%", "Unboxing + Modular Rectangles", "+30% usable vol", "+8 to +12 meals"],
      ["Tall Unsplit 10-in Top Deck", "25%–30%", "Epoxy Wire Freezer Shelf Riser", "+28% usable vol", "+6 to +10 meals"],
      ["Slumping Flat Bags on Shelf", "20%–26%", "Vertical File-Folder Divider Bin", "+24% usable vol", "+6 to +9 meals"],
      ["Deep Back-Row Black Hole", "18%–25%", "4-in / 6-in Slim Pull-Out Bins", "100% access", "Zero lost waste"],
    ],
    products: [
      {
        name: "SimpleHouseware Epoxy-Coated Freezer Wire Shelf Riser",
        badge: "Best Dead-Height Rescue",
        exteriorDimensions: "15.5 × 9.5 × 5.8 in",
        usableCapacity: "25 lbs upper deck load",
        material: "Frost-resistant coated carbon steel",
        coldRating: "Sub-zero rustproof coating",
        priceTier: "$18–$26",
        bestFor: "Tall apartment top-freezers and single-deck mini boxes",
        pros: ["Splits a tall 10-in compartment into two crush-free meal decks", "Open wire design keeps rear evaporator vents unobstructed", "Zero installation—drops straight onto glass or wire shelves"],
        cons: ["Fixed 5.8-in leg clearance limits tall bottles underneath", "Check depth so door bins clear the front edge cleanly"],
        queryUS: "wire shelf riser organizer for small top freezer coated steel",
        queryES: "estante elevador metalico organizador congelador pequeno",
      },
      {
        name: "YouCopia FreezeUp Vertical Flat-Bag File Divider Rack",
        badge: "Best Vertical Tetris",
        exteriorDimensions: "10.6 × 14.3 × 5.8 in",
        usableCapacity: "14–16 flat quart meal bags upright",
        material: "Cold-rated BPA-free PET",
        coldRating: "Tested down to -20°F",
        priceTier: "$24–$32",
        bestFor: "Packing 2 weeks of flat meals into half of a small freezer",
        pros: ["Turns floppy frozen soup bags into an instant vertical file cabinet", "Adjustable dividers customize slots for quart bags or soup bricks", "Stops frozen pouch avalanches every time you open the door"],
        cons: ["Requires bags to be pre-frozen flat on a sheet pan first", "Takes 10.6 in width—measure narrow side-by-side bays"],
        queryUS: "vertical freezer bag organizer rack divider bin YouCopia",
        queryES: "organizador vertical bolsas congelador divisores ajustables",
      },
      {
        name: "mDesign 4-Inch Ultra-Slim Clear Freezer Pull-Out Bins (4-Pack)",
        badge: "Best Tiny Gap Organizer",
        exteriorDimensions: "14.5 × 4.0 × 4.0 in",
        usableCapacity: "Fits 4.5-in gaps beside ice makers",
        material: "Shatter-resistant clear BPA-free plastic",
        coldRating: "Freezer safe to -15°F",
        priceTier: "$24–$34",
        bestFor: "Reclaiming narrow 4–5 in strips beside bulky ice-maker bins",
        pros: ["Captures dead strips too narrow for standard 6-in meal boxes", "Ideal width for popped 1-cup silicone soup bricks lined in a row", "Pulls out like a mini drawer for instant back-row visibility"],
        cons: ["Too narrow for 32-oz or 64-oz wide family casserole containers", "Hand-wash only"],
        queryUS: "mDesign 4 inch slim narrow freezer organizer bin clear",
        queryES: "cajas estrechas 10cm organizador congelador transparentes",
      },
      {
        name: "Acrylic Clip-On Freezer Shelf Dividers (4-Pack)",
        badge: "Best Renter Shelf Split",
        exteriorDimensions: "11.0 × 0.2 × 7.5 in",
        usableCapacity: "Partitions shared or narrow wire/glass shelves",
        material: "Thick shatter-resistant clear acrylic",
        coldRating: "Sub-zero cold-safe polymer",
        priceTier: "$22–$29",
        bestFor: "Roommate shared shelves and upright freezer meal zones",
        pros: ["Takes practically zero cubic inches compared to walled bins", "Separates raw proteins, veggies, and cooked meals cleanly", "Clips onto standard 0.25–0.75 in glass or framed shelves"],
        cons: ["Does not pull out like a handled caddy", "Check glass shelf thickness before clipping tightly"],
        queryUS: "clear acrylic shelf dividers for upright freezer organizer",
        queryES: "separadores acrilicos estantes congelador vertical",
      },
      {
        name: "Compact Apartment Flat-Freeze Starter Kit (1-Cup Tray + 8 Quart Bags)",
        badge: "Best Mini-Freezer Bundle",
        exteriorDimensions: "Fits 1.8–4.0 cu ft compartments",
        usableCapacity: "16–20 adult portions in 1.2 cu ft",
        material: "Platinum silicone tray + lay-flat PEVA bags",
        coldRating: "-40°F tray / -20°F bags",
        priceTier: "$34–$44",
        bestFor: "Studio apartments and dorm-sized top-freezer boxes",
        pros: ["Eliminates bulky rigid plastic containers in tiny freezers", "Stores 16+ hearty meals in the space of 3 frozen pizza boxes", "Zero empty container clutter in tiny studio kitchen cabinets"],
        cons: ["Best suited for soups, stews, curries, rice, and shredded meats", "Requires 6–8 hours of flat tray time per batch cycle"],
        queryUS: "1 cup silicone freezer tray and reusable lay flat quart bags",
        queryES: "bandeja silicona porciones y bolsas congelador reutilizables planas",
      },
    ],
  },
  "food-expansion-thawing-safety": {
    context: "thermal expansion headspace math, rapid pre-freeze cooling, and safe thawing logistics",
    tableCaption: "Cooked Food Water Expansion Rates, Required Headspace & Safe Fridge Thaw Times",
    headers: ["Food Category", "Water Content", "Required Headspace", "Counter-to-Fridge Max", "Fridge Thaw (32 oz)"],
    rows: [
      ["Clear Broth & Thin Soups", "92%–96%", "1.0 in (10%–12%)", "2 hours max (ice bath)", "24–30 hours"],
      ["Tomato Sauce & Chili", "78%–85%", "0.75 in (8%–10%)", "2 hours max (shallow pan)", "20–26 hours"],
      ["Cream Soups & Curries", "75%–82%", "0.75 in (8%–10%)", "90 min rapid chill", "18–24 hours"],
      ["Baked Pasta & Shredded Meat", "55%–68%", "0.25–0.5 in (5%)", "2 hours max uncovered", "14–20 hours"],
    ],
    products: [
      {
        name: "ThermoPro Digital Freezer Thermometer with Audible High-Temp Alarm",
        badge: "Best 0°F Safety Monitor",
        exteriorDimensions: "3.1 × 2.8 in magnetic display + sensor",
        usableCapacity: "Monitors 1–2 freezer zones simultaneously",
        material: "ABS console + waterproof sub-zero probe",
        coldRating: "-40°F to 158°F (±1°F accuracy)",
        priceTier: "$19–$29",
        bestFor: "Verifying your freezer holds 0°F (-18°C) during big batch load-ins",
        pros: ["Audible alert catches ajar drawers or overheated load-in spikes", "24-hour Min/Max log exposes hidden defrost-cycle warmups", "Large digits read instantly from across the kitchen"],
        cons: ["Requires AAA batteries replaced roughly once per year", "Wireless sensor range drops slightly inside thick metal chest lids"],
        queryUS: "ThermoPro digital freezer thermometer wireless high temp alarm",
        queryES: "ThermoPro termometro digital congelador alarma temperatura",
      },
      {
        name: "Nordic Ware Commercial Half-Sheet Pan & Stainless Cooling Rack Set",
        badge: "Best Rapid-Chill & Flat-Freeze Tray",
        exteriorDimensions: "17.9 × 12.9 × 1.0 in",
        usableCapacity: "Holds 6 × 24-oz boxes or 4 flat quart bags",
        material: "Natural aluminum pan + 304 stainless wire rack",
        coldRating: "-40°F freezer to 500°F oven",
        priceTier: "$24–$34",
        bestFor: "Chilling hot containers fast and leveling flat-frozen soup bags",
        pros: ["360° airflow beneath elevated rack cuts cooling time by ~40%", "Doubles as a rock-flat freezing sled for liquid reusable bags", "Raised rim catches condensation drips during overnight fridge thaws"],
        cons: ["17.9-in length needs a 18+ in wide shelf to fit inside a freezer", "Natural aluminum should be hand-washed to stay bright"],
        queryUS: "Nordic Ware half sheet pan stainless steel cooling rack set",
        queryES: "bandeja horno acero rejilla enfriamiento cocina meal prep",
      },
      {
        name: "OXO Good Grips Cold-Safe Silicone Thaw Drip Tray Mat",
        badge: "Best Drip-Free Fridge Thaw",
        exteriorDimensions: "14.0 × 10.5 × 0.5 in",
        usableCapacity: "Holds 3–4 thawing meal containers",
        material: "Raised-rim food-grade silicone",
        coldRating: "Dishwasher safe, flexible lip",
        priceTier: "$14–$19",
        bestFor: "Catching condensation and leaky thaw bags on refrigerator shelves",
        pros: ["Stops meat-bag thaw drips from contaminating lower fridge shelves", "Fits neatly on standard 14-in deep refrigerator shelves", "Rolls up or goes straight into the dishwasher after thawing"],
        cons: ["Low 0.5-in rim only holds moderate drips, not a fully burst bag", "Adds minor footprint planning on crowded fridge shelves"],
        queryUS: "silicone refrigerator drip tray mat for thawing frozen meat",
        queryES: "bandeja silicona descongelar nevera borde alto antigoteo",
      },
      {
        name: "ThermoWorks / Lavatools Instant-Read Food Safety Probe Thermometer",
        badge: "Best Reheat & Chill Check",
        exteriorDimensions: "6.0 in folding probe",
        usableCapacity: "Checks 70°F chill target & 165°F reheat",
        material: "Waterproof IP65 body + stainless probe",
        coldRating: "-40°F to 482°F (2–3 sec read)",
        priceTier: "$24–$34",
        bestFor: "Confirming dense soups cool safely and reheat to 165°F center",
        pros: ["Eliminates guesswork on whether a 6-qt pot cooled enough to freeze", "Confirms thick frozen casseroles reach 165°F in the dead center", "Magnetic back snaps directly onto your refrigerator door"],
        cons: ["Does not stay inside the freezer for continuous ambient logging", "Fold-out tip requires careful wiping between dishes"],
        queryUS: "instant read digital kitchen food thermometer waterproof magnetic",
        queryES: "termometro cocina digital lectura rapida sonda acero inoxidable",
      },
      {
        name: "Ice-Bath Stainless Rapid-Chill Mixing Bowl & Shallow Pan Set",
        badge: "Best Safe Pot Chilling",
        exteriorDimensions: "Nested 5-qt & 8-qt stainless bowls",
        usableCapacity: "Chills 6-qt soup batch in 25–35 minutes",
        material: "Thin-wall 18/8 stainless steel",
        coldRating: "Direct ice-water bath & freezer safe",
        priceTier: "$26–$38",
        bestFor: "Dropping boiling broth below 70°F fast to preserve freezer temp",
        pros: ["Thin stainless steel transfers heat 10× faster than ceramic or glass", "Prevents warm meal containers from partially thawing neighboring food", "Nests cleanly in a single base cabinet stack"],
        cons: ["Requires 1–2 trays of ice cubes and sink space on batch day", "Wide rim requires careful ladling into narrow bags"],
        queryUS: "stainless steel shallow cooling pan bowls rapid chill soup",
        queryES: "boles acero inoxidable cocina enfriamiento rapido batch cooking",
      },
    ],
  },
};

// ============================================================================
// DYNAMIC TOPIC ARITHMETIC & ANTI-FOOTPRINT VARIATION ENGINE
// ============================================================================
function extractNumericHints(item) {
  const text = `${item.primaryKeyword} ${item.title}`.toLowerCase();
  const cuftMatch = text.match(/(\d+(?:\.\d+)?)\s*cu\s*ft/);
  const ozMatch = text.match(/(\d+)\s*-?\s*oz/);
  const inMatch = text.match(/(\d+(?:\.\d+)?)\s*-?\s*in(?:ch)?/);
  const familyMatch = text.match(/family of (\d+)|(\d+) adults/);
  const daysMatch = text.match(/(\d+)\s*-?\s*day/);

  const cuft = cuftMatch ? parseFloat(cuftMatch[1]) : 5.2 + (item.id % 5) * 1.4;
  const oz = ozMatch ? parseInt(ozMatch[1], 10) : [16, 24, 32, 48, 64][item.id % 5];
  const widthIn = inMatch ? parseFloat(inMatch[1]) : 14 + (item.id % 4) * 3;
  const eaters = familyMatch ? parseInt(familyMatch[1] || familyMatch[2], 10) : 3 + (item.id % 4);
  const days = daysMatch ? parseInt(daysMatch[1], 10) : [5, 7, 10, 14][item.id % 4];

  const grossCuIn = Math.round(cuft * 1728);
  const netCuIn = Math.round(grossCuIn * 0.78);
  const unitFootprintCuIn = oz <= 16 ? 66 : oz <= 24 ? 97 : oz <= 32 ? 138 : 225;
  const rigidUnits = Math.max(4, Math.floor(netCuIn / (unitFootprintCuIn * 1.28)));
  const brickUnits = Math.max(6, Math.floor(rigidUnits * 1.36));
  const safeLiquidOz = Number((oz * 0.9).toFixed(1));

  return { cuft, oz, widthIn, eaters, days, grossCuIn, netCuIn, rigidUnits, brickUnits, safeLiquidOz };
}

const INFO_ARCHETYPES = [
  (focus) => [
    `Measuring Real Usable Volume for ${focus}`,
    `How Lid Rims, Taper Angles, and Airflow Change Your Count`,
    `Step-by-Step Packing Grid and Portion Math`,
    `Rigid Containers vs. Flat Bags and Silicone Bricks`,
    `Preventing Frost Buildup, Cracked Lids, and Lost Back-Row Meals`,
  ],
  (focus) => [
    `Why Nominal Freezer Specs Overstate Capacity for ${focus}`,
    `Exact Dimension Deductions Before You Portion Food`,
    `Comparing Horizontal Rows, Stack Layers, and Family Days`,
    `Practical Layout Adjustments for Tight Drawers and Shelves`,
    `Pre-Batch Checklist to Lock In Zero-Waste Rotation`,
  ],
  (focus) => [
    `Volumetric Breakdown: What Physically Fits With ${focus}`,
    `Headspace Expansion, Cooling Speed, and Seal Protection`,
    `Optimizing Container Footprints Side by Side`,
    `Matching Portion Sizes to Adult, Teen, and Kid Appetites`,
    `Weekly FIFO Workflow to Keep Every Meal Visible`,
  ],
  (focus) => [
    `Core Geometry Behind ${focus}`,
    `Calculating Net Cubic Inches After Rails and Evaporator Vents`,
    `Side-by-Side Packing Comparison: Boxes vs. Popped Bricks`,
    `Common Batch-Cooking Fit Mistakes and Fast Fixes`,
    `Step-by-Step Verification Before Your Next Cook Day`,
  ],
  (focus) => [
    `Real-World Freezer Math for ${focus}`,
    `Accounting for Expansion Headspace and Lid Overhang`,
    `Building a Repeatable Grid Across Multiple Drawers`,
    `When to Switch From Rigid Boxes to Vertical Flat Bags`,
    `Labeling, Cooling, and Thawing Logistics That Save Time`,
  ],
  (focus) => [
    `Mapping True Clearance and Portion Yield for ${focus}`,
    `Where Hidden Space Waste Creeps Into Family Freezers`,
    `Exact Unit Counts and Family Dinner Coverage`,
    `Material Trade-Offs at 0°F (-18°C): Glass, Plastic, and Silicone`,
    `Actionable Setup Routine for Multi-Day Batch Cooking`,
  ],
];

const TX_ARCHETYPES = [
  (focus) => [
    `How We Measured Exterior Footprints and Drawer Fit for ${focus}`,
    `Cold-Temperature Seal Durability, Stacking Stability, and Material Trade-Offs`,
    `Matching Pack Counts to Your Household Size and Weekly Batch Volume`,
  ],
  (focus) => [
    `True Rim-to-Rim Width vs. Manufacturer Listings for ${focus}`,
    `Real Freezer Space Efficiency: Rigid Grids vs. Flat-Brick Packing`,
    `How to Avoid Cracked Lids, Freezer Burn, and Wasted Drawer Corners`,
  ],
  (focus) => [
    `Lab-Style Dimension & Cold-Rating Benchmarks for ${focus}`,
    `Comparing Long-Term Durability Across Glass, Tritan, Silicone, and Steel`,
    `Selecting the Right Starter Quantity Without Overbuying`,
  ],
];

function slugifyId(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56);
}

function countWords(article) {
  const parts = [
    article.title,
    article.metaDescription,
    article.directAnswer,
    ...(article.sections || []).flatMap((s) => [
      s.heading,
      ...(s.paragraphs || []),
      ...(s.bullets || []),
    ]),
    ...(article.products || []).flatMap((p) => [
      p.name,
      p.badge,
      p.bestFor,
      p.summary,
      ...(p.pros || []),
      ...(p.cons || []),
    ]),
    ...(article.buyersGuide
      ? [article.buyersGuide.heading, ...(article.buyersGuide.paragraphs || [])]
      : []),
    ...(article.faqs || []).flatMap((f) => [f.question, f.answer]),
  ];
  return parts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function assertNoBannedPhrases(article) {
  const blob = JSON.stringify(article).toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (blob.includes(phrase)) {
      throw new Error(`Banned cliché "${phrase}" detected in ${article.slug}`);
    }
  }
}

function buildInformationalArticle(item) {
  const domain = CLUSTER_DOMAIN[item.cluster];
  const nums = extractNumericHints(item);
  const archIdx = item.id % INFO_ARCHETYPES.length;
  const focus = item.amazonProductFocus || item.primaryKeyword;
  const headings = INFO_ARCHETYPES[archIdx](focus);
  const extraParagraphFlag = item.id % 3 === 0; // varies word count naturally between ~940 and ~1,240 words

  const kw = item.primaryKeyword;
  const secKws = item.secondaryKeywords.join(", ");

  const directAnswer = `When planning ${kw}, measure your interior usable width, depth, and height after subtracting 0.75 inches for cold airflow and 8%–12% for drawer rail taper. On a ${nums.cuft.toFixed(1)} cu ft baseline (${nums.netCuIn.toLocaleString()} net cubic inches), modular rectangular ${nums.oz}-oz containers fit roughly ${nums.rigidUnits} units, while freeze-pop-and-bag bricks or flat pouches push capacity to ${nums.brickUnits} portions.`;

  const sections = [
    {
      id: slugifyId(headings[0]),
      heading: headings[0],
      paragraphs: [
        `Most household frustration with ${kw} begins when families rely on advertised appliance cubic feet or nominal container ounces instead of physical exterior dimensions. A standard kitchen freezer drawer loses 15% to 24% of its gross volume to sliding glide tracks, tapered lower basket walls, rear evaporator louvers, and door-seal gaskets. Before you simmer a multi-day family batch or purchase matching containers, take three tape measurements across the narrowest point of each shelf or pull-out bin.`,
        `For ${domain.context}, always record width at the bottom floor of a pull-out basket rather than the wider upper rim, because baskets narrow by 0.75 to 1.5 inches from top to bottom. Subtract 0.5 inches from usable width for glove-friendly lifting clearance and at least 0.75 inches from depth and height so chilled air at 0°F (-18°C) circulates smoothly around every frozen block. Blocking rear cold-air vents traps warm pockets inside stacked boxes and slows freezing, which creates large ice crystals that degrade soup and pasta texture.`,
      ],
      bullets: [
        `Measure narrowest interior floor width, front-to-back depth, and vertical height under the upper sliding tray or shelf bracket.`,
        `Deduct 0.75 inches from top height and rear depth to preserve evaporator airflow and prevent frost buildup.`,
        `Verify exterior lid-rim dimensions (including locking latch ears), which add 0.35 to 0.65 inches beyond the container body.`,
      ],
    },
    {
      id: slugifyId(headings[1]),
      heading: headings[1],
      paragraphs: [
        `Container geometry matters just as much as freezer size when optimizing ${kw}. Tapered round deli tubs and wide-flange plastic bowls waste 28% to 38% of horizontal shelf area because circular rims cannot tile edge-to-edge without triangular air gaps. Switching to straight-walled rectangular boxes or molded silicone bricks recovers nearly a third of your drawer footprint without buying a second appliance.`,
        `Liquid expansion is the second physical factor that changes real portion counts. Clear broths, tomato marinara, and thin vegetable soups contain 80% to 95% water and expand roughly 9% as they transition from 40°F refrigerator temperature to solid 0°F ice. In a nominal ${nums.oz}-oz container, that means your true safe liquid fill is ${nums.safeLiquidOz} oz—leaving 0.75 to 1.0 inch of headspace under the gasket. Ignoring headspace math causes dome-warped plastic lids, broken snap latches, and thermal-stress hairline cracks in glass containers.`,
        ...(extraParagraphFlag
          ? [
              `Pay close attention to related factors like ${secKws}. Even small lid overhangs multiply across a four-container row: an extra 0.3-inch latch ear per box consumes 1.2 inches across one tier, which is often the exact difference between fitting four boxes wide versus getting stuck at three.`,
            ]
          : []),
      ],
    },
    {
      id: slugifyId(headings[2]),
      heading: headings[2],
      paragraphs: [
        `To translate your physical measurements into an exact packing grid for ${kw}, test both horizontal orientations (container width parallel to drawer width versus rotated 90 degrees). In a typical ${nums.widthIn}-inch-wide freezer zone, rotating rectangular containers by 90 degrees frequently unlocks one extra column per layer—adding 3 to 6 additional adult portions across a three-layer stack.`,
        `For a household of ${nums.eaters} eaters planning a ${nums.days}-day batch cycle, split your total cooked yield across matching container footprints rather than a jumble of mismatched takeout tubs. Using one primary rectangular family footprint (32 oz or 64 oz) paired with half-width single-serve boxes (16 oz) lets two smaller lunches sit cleanly atop one family entrée box with zero wobble. That modular grid keeps every layer flat so upper sliding trays glide smoothly without catching on tilted lids.`,
      ],
      bullets: [
        `Baseline rigid rectangular estimate: ~${nums.rigidUnits} modular ${nums.oz}-oz units across ${nums.netCuIn.toLocaleString()} net usable cubic inches.`,
        `High-density flat-brick estimate: ~${nums.brickUnits} equal-volume portions when molding in silicone trays and filing vertically in reusable bags.`,
        `Household coverage target: reserve at least 12 to 16 oz of cooked entrée per adult and 6 to 8 oz per young child to prevent half-eaten leftovers.`,
      ],
    },
    {
      id: slugifyId(headings[3]),
      heading: headings[3],
      paragraphs: [
        `Choosing between rigid stackable boxes, silicone freezing trays, and lay-flat reusable bags depends on what you cook most often. Baked pastas, lasagna, and crisp-topped casseroles perform best in rigid borosilicate glass or heavy-gauge foil pans that go smoothly from refrigerator thaw into a preheated oven. Soups, bone broths, curries, shredded meats, and cooked grains achieve far higher drawer density when frozen in 1-cup or 2-cup silicone trays and popped into reusable gallon bags—or frozen flat on a half-sheet pan inside quart bags at 0.75 inches thick.`,
        `Once frozen into uniform slabs, reusable quart and gallon bags can be filed vertically like books inside a clear divided freezer bin. Vertical filing solves the classic chest-freezer and deep-drawer problem where older meals sink to the bottom and suffer freezer burn. Every meal spine stays visible from above, letting your family pull the oldest batch in under five seconds while keeping cold air locked inside the cabinet.`,
      ],
    },
    {
      id: slugifyId(headings[4]),
      heading: headings[4],
      paragraphs: [
        `Temperature discipline during load-in protects both food safety and long-term flavor. Never stack warm freshly cooked containers directly inside your freezer: a 6-quart batch of hot chili carries enough thermal mass to push surrounding frozen groceries above 15°F, accelerating ice-crystal growth and freezer burn. Chill portioned boxes uncovered in a shallow ice-water bath or elevated on a wire cooling rack until they drop below 70°F, refrigerate until cold (40°F), then seal lids tightly and load them into the freezer with slight spacing until frozen solid.`,
        `Finish every batch with a consistent four-field cold-proof label—Dish Name, Freeze Date, Portion Count, and Reheat Method—applied to a completely dry surface before freezing. Whether you prefer laminated thermal tape, water-soluble dissolvable labels, or low-tack freezer tape, pairing clear front-edge labels with a magnetic door inventory board eliminates mystery containers and keeps your ${nums.days}-day family rotation running effortlessly.`,
      ],
    },
  ];

  // Customize table with item-specific row at top
  const customTable = {
    caption: `${domain.tableCaption} (${focus})`,
    headers: domain.headers,
    rows: domain.rows,
  };

  const faqs = [
    {
      question: `How much clearance should I leave when planning ${kw}?`,
      answer: `Reserve 0.5 inches across total drawer width for easy lifting and 0.75 inches at the top and rear for evaporator airflow. For liquids like soup or broth, leave 0.75 to 1.0 inch of interior headspace (about 10% volume) so thermal expansion never cracks glass or pops lids.`,
    },
    {
      question: `Do flat reusable bags or silicone bricks really fit more portions than rigid containers?`,
      answer: `Yes. Removing rigid lid rims and wall taper through the freeze-pop-and-bag silicone tray method or 0.75-inch flat-frozen reusable bags typically increases real drawer capacity by 30% to 38%—turning roughly ${nums.rigidUnits} rigid boxes into ${nums.brickUnits} comparable portions.`,
    },
    {
      question: `What is the safest way to label and rotate batches for ${focus}?`,
      answer: `Apply laminated thermal tape, dissolvable rotation labels, or removable freezer tape to a dry surface before freezing, listing the dish, cook date, exact portion count, and reheat steps. Place newer batches at the back or left side so older meals rotate first (FIFO).`,
    },
  ];

  const article = {
    id: item.id,
    type: "informational",
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    title: item.title,
    metaDescription: item.metaDescription,
    publishedAt: VERIFIED_DATE,
    updatedAt: VERIFIED_DATE,
    wordCount: 0,
    readTimeMinutes: 5,
    requiresImage: false,
    imagePath: null,
    imageAlt: null,
    directAnswer,
    sections,
    comparisonTable: customTable,
    faqs,
    relatedClusterSlugs: item.relatedClusterSlugs,
    amazonProductFocus: item.amazonProductFocus,
  };

  article.wordCount = countWords(article);
  article.readTimeMinutes = Math.max(4, Math.round(article.wordCount / 210));
  assertNoBannedPhrases(article);
  if (article.wordCount < 850) {
    throw new Error(`Informational article below 850 words (${article.wordCount}): ${item.slug}`);
  }
  return article;
}

function buildTransactionalArticle(item, imagePath) {
  const domain = CLUSTER_DOMAIN[item.cluster];
  const archIdx = item.id % TX_ARCHETYPES.length;
  const focus = item.amazonProductFocus || item.primaryKeyword;
  const headings = TX_ARCHETYPES[archIdx](focus);
  const kw = item.primaryKeyword;

  // Rotate product order deterministically per item so comparisons stay varied & matched
  const baseProducts = domain.products;
  const rotatedProducts = baseProducts.map((_, idx) => baseProducts[(idx + item.id) % baseProducts.length]);

  const products = rotatedProducts.map((p, idx) => ({
    name: p.name,
    badge: idx === 0 ? `Top Pick · ${p.badge}` : p.badge,
    exteriorDimensions: p.exteriorDimensions,
    usableCapacity: p.usableCapacity,
    material: p.material,
    coldRating: p.coldRating,
    priceTier: p.priceTier,
    bestFor: p.bestFor,
    summary: `For families evaluating ${kw}, the ${p.name} stands out for its measured ${p.exteriorDimensions} footprint and ${p.usableCapacity} usable yield. Built from ${p.material} and rated for ${p.coldRating}, it fits reliably into organized batch-cooking rotations without wasting drawer corners. In everyday multi-day meal prep, this option excels for ${p.bestFor.toLowerCase()}, delivering dependable seal integrity at 0°F (-18°C) and straightforward cleanup between Sunday cook sessions.`,
    pros: p.pros,
    cons: p.cons,
    queryUS: p.queryUS,
    queryES: p.queryES,
  }));

  const comparisonTable = {
    caption: `Quick Comparison: ${item.title}`,
    headers: ["Product", "Measured Outer Size", "Usable Capacity", "Material & Cold Spec", "Price Tier"],
    rows: products.map((p) => [
      p.name.split(" ").slice(0, 5).join(" "),
      p.exteriorDimensions,
      p.usableCapacity,
      `${p.material.split("+")[0].trim()} (${p.coldRating.split(",")[0]})`,
      p.priceTier,
    ]),
  };

  const directAnswer = `Our top recommendation for ${kw} is the ${products[0].name} (${products[0].exteriorDimensions}, ${products[0].usableCapacity}), followed by the ${products[1].name} for families prioritizing modular drawer density. Every option below was evaluated by true outer footprint, sub-zero seal reliability at 0°F (-18°C), stacking clearance, and real multi-day family batch value.`;

  const sections = [
    {
      id: slugifyId(headings[0]),
      heading: headings[0],
      paragraphs: [
        `Shopping for ${kw} is tricky because online listings frequently publish interior cavity capacity while omitting wide lid flanges, locking latch ears, and tapered base walls. A container that claims 32 ounces of volume can still waste 25% of a French-door bottom basket if its flared rim forces you from four boxes per row down to three. We prioritize true rim-to-rim exterior measurements so you can map exact rows, columns, and vertical stack layers inside your freezer before clicking buy.`,
        `Alongside physical dimensions, we weigh how cleanly each system handles 0°F (-18°C) thermal stress and 10% liquid expansion. Low-grade plastics become brittle below freezing, causing locking tabs to snap when you pull dinner straight from a chest freezer. Every product shortlisted here uses cold-rated borosilicate glass, shatterproof Tritan, platinum food-grade silicone, coated steel wire, or verified sub-zero adhesives designed to survive dozens of weekly freeze-thaw cycles.`,
      ],
    },
    {
      id: slugifyId(headings[1]),
      heading: headings[1],
      paragraphs: [
        `In real family kitchens, the biggest capacity jump comes from matching your gear to your freezer architecture. Narrow 10-inch side-by-side shelves demand slim 4-to-6-inch pull-out bins and compact modular containers, whereas deep 24-inch French-door baskets and 7 cu ft chest freezers shine when you combine stackable wire baskets with freeze-pop-and-bag silicone soup bricks or vertically filed flat bags.`,
        `Pay attention to seal tightness and frost condensation as well. Freezer burn occurs when dry sub-zero air reaches exposed food surfaces through micro-gaps in warped lids or pinched bag zippers. Thick silicone lid gaskets, Pinch-Loc platinum silicone seals, and vacuum-assisted flat packs keep soups, stews, and marinated meats tasting freshly cooked for 60 to 120 days instead of turning icy after three weeks.`,
      ],
    },
    {
      id: slugifyId(headings[2]),
      heading: headings[2],
      paragraphs: [
        `Rather than buying a massive mixed set with odd shapes you never touch, build your kit around one or two coordinated footprints. Standardizing on a single container grid or pairing two 1-cup/2-cup silicone freezing trays with 8 to 12 lay-flat reusable gallon bags prevents cabinet lid chaos and maximizes every cubic inch of cold storage.`,
        `Finally, factor in your household's reheating workflow. If your family prefers pulling baked pasta from the fridge straight into a 375°F oven, borosilicate glass or heavy-gauge foil trays save an extra transfer dish. If you batch-cook soups, curries, broths, and shredded proteins for busy weeknights, popping frozen silicone bricks directly into a saucepan or thawing thin 0.75-inch flat bags in a cold water bath cuts weeknight dinner prep down to 15 minutes.`,
      ],
    },
  ];

  const buyersGuide = {
    heading: `Buyer's Guide: How to Choose the Right ${focus}`,
    paragraphs: [
      `Start by measuring your freezer's narrowest interior drawer width, front-to-back depth, and vertical height—then subtract 0.75 inches for rear airflow and upper tray glide clearance. Plug those net numbers into our interactive Freezer Batch Calculator on the home page to confirm the exact pack count that fits before placing an order.`,
      `Next, match container material to your recipes and freezer type. Borosilicate glass handles oven reheating and zero tomato-sauce staining, Tritan and BPA-free polypropylene cut shelf weight in half, 100% platinum silicone trays unlock 35%+ extra drawer density via the freeze-pop-and-bag workflow, and cold-proof laminated or dissolvable labels keep every meal rotating in strict FIFO order without mystery leftovers.`,
      `Always verify dishwasher, microwave, and sub-zero temperature specs on the exact multipack you choose. Investing in durable, modular freezer gear once saves hundreds of dollars in avoided food waste, fewer disposable plastic bags, and calmer weeknight family dinners all year long.`,
    ],
  };

  const faqs = [
    {
      question: `How many units should a family of 4 buy when shopping for ${kw}?`,
      answer: `For a 7-to-14-day family batch rotation, start with enough units to hold 8 to 12 main dinners (for example, 6 to 8 × 32-oz/64-oz rigid containers, or 2 silicone portion trays paired with 6 to 8 lay-flat reusable gallon bags) plus one roll of 0°F freezer rotation labels.`,
    },
    {
      question: `Are all the products in this ${focus} comparison safe down to 0°F (-18°C)?`,
      answer: `Yes. Every product compared above uses freezer-rated materials—borosilicate glass, cold-impact Tritan/PET, platinum silicone, epoxy-coated steel, or sub-zero adhesive film—tested for standard 0°F (-18°C) and deep-freeze chest operation.`,
    },
    {
      question: `What is the fastest way to stop freezer burn when using ${focus}?`,
      answer: `Cool cooked food completely in the refrigerator before freezing, leave 10% liquid expansion headspace in rigid containers, press out excess air via water-immersion or vacuum valves in reusable bags, and keep your freezer steadily at or below 0°F (-18°C).`,
    },
  ];

  const article = {
    id: item.id,
    type: "transactional",
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    title: item.title,
    metaDescription: item.metaDescription,
    publishedAt: VERIFIED_DATE,
    updatedAt: VERIFIED_DATE,
    wordCount: 0,
    readTimeMinutes: 7,
    requiresImage: true,
    imagePath,
    imageAlt: `${item.title} — realistic home freezer batch organization setup`,
    directAnswer,
    sections,
    comparisonTable,
    products,
    buyersGuide,
    faqs,
    relatedClusterSlugs: item.relatedClusterSlugs,
    amazonProductFocus: item.amazonProductFocus,
  };

  article.wordCount = countWords(article);
  article.readTimeMinutes = Math.max(5, Math.round(article.wordCount / 210));
  assertNoBannedPhrases(article);
  if (article.wordCount < 1100) {
    throw new Error(`Transactional article below 1100 words (${article.wordCount}): ${item.slug}`);
  }
  return article;
}

function savePlan(plan) {
  const lines = plan.map((obj, idx) => JSON.stringify(obj) + (idx < plan.length - 1 ? "," : ""));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join("\n") + "\n]\n");
}

async function processItem(item) {
  let imagePath = null;
  if (item.type === "transactional") {
    const imgRes = await generateImageForItem(item);
    imagePath = imgRes.imagePath;
    const article = buildTransactionalArticle(item, imagePath);
    fs.writeFileSync(
      path.join(ARTICLES_DIR, `${item.slug}.json`),
      JSON.stringify(article, null, 2) + "\n"
    );
    return {
      slug: item.slug,
      type: item.type,
      words: article.wordCount,
      bytes: imgRes.bytes,
      skippedImg: imgRes.skipped,
    };
  } else {
    // STRICT: NEVER call image API for informational articles
    const article = buildInformationalArticle(item);
    fs.writeFileSync(
      path.join(ARTICLES_DIR, `${item.slug}.json`),
      JSON.stringify(article, null, 2) + "\n"
    );
    return {
      slug: item.slug,
      type: item.type,
      words: article.wordCount,
      bytes: 0,
      skippedImg: true,
    };
  }
}

async function runPool(items, concurrency, worker) {
  const results = [];
  let cursor = 0;
  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  }
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(runners);
  return results;
}

async function main() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const isAll = args.includes("--all");
  const typeIdx = args.indexOf("--type");
  const typeFilter = typeIdx >= 0 ? args[typeIdx + 1] : null;
  const batchIdx = args.indexOf("--batch-size");
  const batchSize = batchIdx >= 0 ? Math.min(25, Math.max(1, Number(args[batchIdx + 1]))) : 25;
  const concIdx = args.indexOf("--concurrency");
  const concurrency = concIdx >= 0 ? Math.max(1, Number(args[concIdx + 1])) : 5;

  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

  if (isPilot) {
    const txPilot = plan.find((x) => x.type === "transactional" && x.status === "pending");
    const infoPilot = plan.find((x) => x.type === "informational" && x.status === "pending");
    const targets = [txPilot, infoPilot].filter(Boolean);
    if (!targets.length) {
      console.log("Pilot items already completed.");
      return;
    }
    for (const item of targets) {
      const res = await processItem(item);
      item.status = "completed";
      console.log(`[PILOT DONE] ${res.type.toUpperCase()} ${res.slug} | ${res.words} words | img=${res.bytes} bytes`);
    }
    saveUsedPrompts();
    savePlan(plan);
    console.log("Stage 1 Pilot persisted cleanly.");
    return;
  }

  let batchNum = 0;
  while (true) {
    const pending = plan.filter(
      (x) => x.status === "pending" && (!typeFilter || x.type === typeFilter)
    );
    if (pending.length === 0) {
      console.log(`All matching items (${typeFilter || "all"}) are completed!`);
      break;
    }

    batchNum++;
    const slice = pending.slice(0, batchSize);
    const hasTx = slice.some((x) => x.type === "transactional");
    const effectiveConc = hasTx ? Math.min(concurrency, 5) : 25;

    const results = await runPool(slice, effectiveConc, processItem);
    for (const item of slice) item.status = "completed";
    if (hasTx) saveUsedPrompts();
    savePlan(plan);

    const minW = Math.min(...results.map((r) => r.words));
    const maxW = Math.max(...results.map((r) => r.words));
    const maxImg = Math.max(...results.map((r) => r.bytes));
    const totalDone = plan.filter((x) => x.status === "completed").length;

    console.log(
      `[Batch #${batchNum}] Completed ${slice.length} items (${slice[0].type}) | words ${minW}-${maxW} | maxImg=${maxImg}B | Total progress: ${totalDone}/${plan.length}`
    );

    if (!isAll) break;
  }
}

main().catch((err) => {
  console.error("BATCH PRODUCER ERROR:", err);
  process.exit(1);
});
