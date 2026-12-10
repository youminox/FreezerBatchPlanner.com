export const AMAZON_TAG_US = "freezerbatchplanner-20";
export const AMAZON_TAG_ES = "freezerbatchplanner-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonGearItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  specs: string[];
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Automatic geolocation routing replicated from viniloretro.com:
 * - Spain & Europe -> amazon.es with tag=freezerbatchplanner-21
 * - USA, Americas & Rest of World -> amazon.com with tag=freezerbatchplanner-20
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export function buildAmazonSearchUrl(
  queryUS: string,
  queryES: string | undefined,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    const q = encodeURIComponent(queryES || queryUS);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  const q = encodeURIComponent(queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonProductUrl(
  item: { queryUS: string; queryES?: string; asinUS?: string; asinES?: string },
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (item.asinES) {
      return `https://www.amazon.es/dp/${item.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return buildAmazonSearchUrl(item.queryUS, item.queryES, "ES");
  }
  if (item.asinUS) {
    return `https://www.amazon.com/dp/${item.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return buildAmazonSearchUrl(item.queryUS, item.queryES, "US");
}

export const CLUSTER_GEAR: Record<string, AmazonGearItem[]> = {
  "freezer-drawer-capacity": [
    {
      id: "youcopia-freezer-bin-dividers",
      badge: "Best Drawer Divider System",
      title: "YouCopia FreezeUp Adjustable Freezer Bin with 5 Dividers",
      subtitle:
        "Keeps flat-frozen meal bags and silicone bricks standing upright inside deep French-door pull-out drawers.",
      specs: [
        "Outer footprint: 10.6 × 14.3 × 5.8 in",
        "5 snap-in vertical dividers prevent bag avalanche",
        "Cold-safe BPA-free plastic rated down to -20°F",
      ],
      queryUS: "YouCopia FreezeUp freezer bin organizer adjustable dividers",
      queryES: "organizador cajon congelador divisores ajustables",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "chest-freezer-wire-baskets",
      badge: "Chest Freezer Upgrade",
      title: "Stackable Coated Steel Chest Freezer Wire Organizer Bins (4-Pack)",
      subtitle:
        "Color-coded open-wire baskets that allow cold air circulation while lifting full 7-day meal layers cleanly.",
      specs: [
        "Fits 5 cu ft, 7 cu ft & 14 cu ft chest freezers",
        "Fold-down handles support 35 lbs per stacked basket",
        "Open wire grid eliminates frost-trapped dead zones",
      ],
      queryUS: "stackable wire organizer baskets for 7 cu ft chest freezer",
      queryES: "cestas apilables organizador congelador arcon metal",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "stackable-freezer-containers": [
    {
      id: "pyrex-snapware-glass-32oz",
      badge: "Best Borosilicate Glass",
      title: "Snapware Pyrex Total Solution 32-oz Rectangular Glass Freezer Containers",
      subtitle:
        "Straight-sided borosilicate glass resists freezer-to-oven thermal shock and stacks squarely with minimal taper waste.",
      specs: [
        "Outer lid footprint: 8.1 × 6.1 × 2.8 in (4-cup / 32 oz)",
        "4-latch silicone gasket lid blocks freezer burn odors",
        "Write-and-erase lid surface simplifies batch rotation",
      ],
      queryUS: "Pyrex Snapware rectangular glass meal prep freezer containers 4 cup",
      queryES: "Pyrex recipientes cristal rectangulares congelador tapa hermetica",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "rubbermaid-brilliance-tritan",
      badge: "Best Lightweight Stacker",
      title: "Rubbermaid Brilliance BPA-Free Stackable Freezer Meal Prep Set",
      subtitle:
        "Crystal-clear shatterproof Tritan walls with modular recessed lids that lock into stable 3-high freezer towers.",
      specs: [
        "Modular footprints nest 16 oz, 24 oz & 38 oz on one grid",
        "Built-in splatter vents for microwave reheating",
        "100% leakproof gasket safe for broths and curries",
      ],
      queryUS: "Rubbermaid Brilliance food storage freezer containers stackable",
      queryES: "Rubbermaid Brilliance tuppers apilables congelador hermeticos",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "silicone-freezing-trays": [
    {
      id: "souper-cubes-1cup-2pack",
      badge: "Editor's Choice Brick Tray",
      title: "Souper Cubes 1-Cup Extra-Large Silicone Freezing Tray with Lid (2-Pack)",
      subtitle:
        "Steel-reinforced rim prevents floppy spills on the walk to the freezer and molds exact 8-oz / 250-ml rectangular bricks.",
      specs: [
        "Outer tray: 11.75 × 5.75 × 2.5 in (4 × 1-cup wells)",
        "Clear snap-on lid allows safe 3-tray vertical stacking",
        "100% platinum food-grade silicone, oven-safe to 415°F",
      ],
      queryUS: "Souper Cubes 1 cup silicone freezer tray with lid 2 pack",
      queryES: "bandeja silicona congelar porciones sopa 250ml con tapa",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "souper-cubes-2cup-family",
      badge: "Best 2-Cup Family Blocks",
      title: "Souper Cubes 2-Cup Silicone Soup & Chili Freezer Mold with Lid",
      subtitle:
        "Freezes two 16-oz adult entrée blocks per tray that pop out cleanly and file 4-across inside a gallon freezer bag.",
      specs: [
        "Fill lines at 1 cup, 2 cups, 250 ml & 500 ml",
        "Steel-ring frame holds heavy stews without bowing",
        "Boosts drawer portion capacity ~35% vs round deli tubs",
      ],
      queryUS: "Souper Cubes 2 cup silicone freezing tray with lid",
      queryES: "molde silicona congelar caldos guisos 500ml con tapa",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "reusable-freezer-bags": [
    {
      id: "stasher-platinum-silicone-gallon",
      badge: "Best Platinum Silicone Bag",
      title: "Stasher Platinum Silicone Reusable Half-Gallon & Gallon Freezer Bags",
      subtitle:
        "Pinch-Loc airtight seal withstands -40°F to 425°F—freeze flat, stand upright in file bins, or thaw straight in hot water.",
      specs: [
        "Half-gallon (64 oz): 10.25 × 8.25 in flat profile",
        "Dishwasher, sous-vide, microwave & freezer safe",
        "Zero plasticizers or PEVA seam splitting over time",
      ],
      queryUS: "Stasher reusable silicone freezer bags half gallon gallon",
      queryES: "Stasher bolsas silicona reutilizables congelador grandes",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "rezip-layflat-peva-gallon",
      badge: "Best Budget Flat-Freeze Pack",
      title: "rezip Lay-Flat BPA-Free Reusable PEVA Freezer Bags (Quart & Gallon Kit)",
      subtitle:
        "Double-lock leakproof closure freezes sauces and shredded proteins into crisp 0.75-inch flat sheets for vertical filing.",
      specs: [
        "Color-coded seals for meat, vegetarian & broth batches",
        "Freezes 100% flat without bulky gusseted corners",
        "Replaces 300+ disposable freezer bags per unit",
      ],
      queryUS: "rezip lay flat reusable freezer bags gallon quart",
      queryES: "bolsas congelador reutilizables cierre hermetico PEVA sin BPA",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "freezer-labels-inventory": [
    {
      id: "brother-ptouch-laminated-freezer",
      badge: "Best Cold-Proof Label Maker",
      title: "Brother P-Touch Cube / Home Label Maker with TZe Laminated Freezer Tape",
      subtitle:
        "Laminated TZe adhesive holds firmly on glass, PP, and silicone at -18°C / 0°F without smudging from frost condensation.",
      specs: [
        "Waterproof, oil-proof & freezer-tested down to -40°F",
        "Peels cleanly without sticky residue after thawing",
        "Prints dish name, portion count & cook/use-by dates",
      ],
      queryUS: "Brother P-Touch label maker TZe laminated waterproof freezer tape",
      queryES: "etiquetadora Brother P-Touch cinta laminada resistente congelador",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "dissolvable-freezer-labels-500",
      badge: "Fastest Wash-Off Labels",
      title: "1×2-Inch Dissolvable Freezer Food Rotation Labels (500-Roll)",
      subtitle:
        "Sticks solidly through months of 0°F deep freezing, then dissolves completely in 30 seconds of warm tap water.",
      specs: [
        "Pre-printed Item / Date / Portions fields for FIFO",
        "Safe on glass, Tritan, polypropylene & stainless steel",
        "Zero adhesive gum left in dishwashers",
      ],
      queryUS: "dissolvable food storage freezer labels 1x2 roll 500",
      queryES: "etiquetas solubles agua congelador tuppers cocina rollo",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "family-portion-distribution": [
    {
      id: "prep-naturals-glass-5pack-36oz",
      badge: "Best Family Batch Set",
      title: "Prep Naturals 36-oz Borosilicate Glass Freezer Containers (5-Pack)",
      subtitle:
        "Sized so a single 6-quart Instant Pot chili or curry splits evenly into five 2-adult family dinners with proper headspace.",
      specs: [
        "Outer size: 8.0 × 6.0 × 2.9 in per container",
        "Stackable lids match standard 12-in & 18-in shelves",
        "Oven-safe glass base goes from thaw to 450°F bake",
      ],
      queryUS: "Prep Naturals 36 oz glass meal prep freezer containers 5 pack",
      queryES: "set 5 recipientes cristal 1 litro congelador batch cooking",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "magnetic-freezer-inventory-board",
      badge: "Best Door Inventory Chart",
      title: "Magnetic Dry-Erase Freezer Inventory & Meal Rotation Board",
      subtitle:
        "Tracks exact portion counts per drawer on the outside of the fridge so your family stops holding the freezer door open.",
      specs: [
        "Stain-resistant PET surface with 4 fine-tip markers",
        "Columns for Dish, Drawer Zone, Portions & Freeze Date",
        "Cuts forgotten freezer-burned meals by over 60%",
      ],
      queryUS: "magnetic dry erase freezer inventory list board fridge",
      queryES: "pizarra magnetica nevera inventario congelador rotuladores",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "small-freezer-optimization": [
    {
      id: "mdesign-narrow-freezer-bins",
      badge: "Best Narrow Shelf Bin",
      title: "mDesign 4-Inch & 6-Inch Slim Clear Freezer Organizer Bins (4-Pack)",
      subtitle:
        "Turns narrow side-by-side and apartment top-freezer shelves into slide-out drawers so back-row meals never disappear.",
      specs: [
        "Slim 6 × 14.5 × 4 in profile fits tight side-by-side bays",
        "Built-in pull handle slides smoothly over wire shelves",
        "Shatter-resistant PET stays clear in sub-zero air",
      ],
      queryUS: "mDesign narrow clear plastic freezer organizer bins handles",
      queryES: "cajas organizadoras estrechas congelador transparentes asas",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "expandable-freezer-shelf-riser",
      badge: "Dead-Height Rescue",
      title: "Coated Steel Stackable Freezer Shelf Riser for Tall Compartments",
      subtitle:
        "Splits tall 10-inch top-freezer cavities into two stable decks so fragile bags don't get crushed under frozen trays.",
      specs: [
        "Adjustable width fits 12–21 in apartment freezer decks",
        "Frost-resistant epoxy steel holds up to 25 lbs",
        "Preserves rear air-vent circulation gap",
      ],
      queryUS: "stackable freezer shelf organizer riser wire rack",
      queryES: "estante apilable organizador congelador metalico",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "food-expansion-thawing-safety": [
    {
      id: "cooling-rack-sheet-pan-combo",
      badge: "Safe Pre-Freeze Cooling",
      title: "Stainless Steel Half-Sheet Cooling Rack & Rim Tray Set",
      subtitle:
        "Elevates hot portioned containers and flat bags for rapid 360° airflow cooling before entering the freezer.",
      specs: [
        "Speeds counter-to-fridge chill by up to 40%",
        "Prevents warm containers from raising freezer temp > 0°F",
        "Doubles as a flat-freeze tray for reusable soup bags",
      ],
      queryUS: "stainless steel cooling rack baking sheet pan set meal prep",
      queryES: "rejilla enfriamiento acero inoxidable bandeja horno cocina",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "freezer-thermometer-alarm",
      badge: "0°F Safety Monitor",
      title: "Digital Freezer Thermometer with High-Temp Audible Alarm",
      subtitle:
        "Confirms your freezer stays at or below 0°F (-18°C) during big family batch-cooking load-ins.",
      specs: [
        "Min/Max 24-hour memory spots defrost-cycle spikes",
        "Large LCD display reads clearly through frost",
        "Alerts if an overstuffed drawer props the door open",
      ],
      queryUS: "digital freezer thermometer min max alarm 0 degrees",
      queryES: "termometro digital congelador alarma temperatura maxima",
      ctaLabel: "Check Price on Amazon",
    },
  ],
};

export function getGearForCluster(cluster: string): AmazonGearItem[] {
  return CLUSTER_GEAR[cluster] || CLUSTER_GEAR["stackable-freezer-containers"];
}
