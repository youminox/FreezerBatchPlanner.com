export const SITE_DOMAIN = "FreezerBatchPlanner.com";
export const SITE_NAME = "FreezerBatchPlanner";
export const SITE_URL = "https://freezerbatchplanner.com";
export const SITE_TAGLINE =
  "Family Freezer Batch Portion Calculator, Drawer Capacity Guides & Stackable Container Reviews";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  tagline: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "freezer-drawer-capacity",
    name: "Freezer Drawer & Compartment Capacity Guides",
    shortName: "Drawer Capacity",
    icon: "🧊",
    tagline: "Exact portion counts by freezer cubic feet and drawer dimensions",
    description:
      "Calculate how many 16-oz, 24-oz, 32-oz, and 64-oz family meals actually fit inside French-door bottom drawers, narrow side-by-side shelves, top-freezer decks, upright freezers, and 3.5–14 cu ft chest freezers after rails and airflow deductions.",
    transactionalTarget: 6,
    informationalTarget: 210,
  },
  {
    slug: "stackable-freezer-containers",
    name: "Stackable Freezer Containers & Rigid Meal Prep Boxes",
    shortName: "Stackable Containers",
    icon: "🍱",
    tagline: "Modular glass, BPA-free PP & stainless stacking geometry",
    description:
      "Compare outer lid footprints, wall draft-angle taper losses, thermal-shock safety, and vertical stack limits across borosilicate glass, polypropylene, and stainless steel freezer containers.",
    transactionalTarget: 10,
    informationalTarget: 210,
  },
  {
    slug: "silicone-freezing-trays",
    name: "Silicone Portion Trays & Broth/Sauce Brick Systems",
    shortName: "Silicone Trays",
    icon: "🧇",
    tagline: "1/2-cup, 1-cup & 2-cup freeze-pop-and-bag brick packing",
    description:
      "Master silicone freezing trays with rigid lids to mold uniform soup, chili, sauce, and rice bricks—then transfer frozen blocks into bags to gain up to 38% more usable drawer density.",
    transactionalTarget: 9,
    informationalTarget: 185,
  },
  {
    slug: "reusable-freezer-bags",
    name: "Reusable Freezer Bags, Flat-Freezing & Vacuum Packs",
    shortName: "Reusable Bags",
    icon: "🛍️",
    tagline: "Platinum silicone vs. PEVA flat-file vertical packing",
    description:
      "Eliminate round-tub dead corners with lay-flat quart and gallon reusable bags, double-zip freezer-burn seals, vertical file-folder storage bins, and vacuum-sealed flat meal packs.",
    transactionalTarget: 9,
    informationalTarget: 190,
  },
  {
    slug: "freezer-labels-inventory",
    name: "Freezer Labels, Label Makers & FIFO Inventory Systems",
    shortName: "Labels & FIFO",
    icon: "🏷️",
    tagline: "0°F / -18°C cold-proof adhesives, dissolvable tags & rotation",
    description:
      "Keep multi-day family meal prep rotating smoothly with extreme-cold thermal label makers, water-soluble date stickers, condensation-proof markers, and FIFO door-closed inventory charts.",
    transactionalTarget: 8,
    informationalTarget: 175,
  },
  {
    slug: "family-portion-distribution",
    name: "Family Batch Portioning & Multi-Day Meal Math",
    shortName: "Family Portions",
    icon: "👨‍👩‍👧‍👦",
    tagline: "Convert 6-qt & 8-qt batch pots into exact household meal days",
    description:
      "Split Instant Pot, slow cooker, stockpot, and sheet-pan yields into accurate adult, teen, and toddler portions for 5-day, 7-day, 14-day, and 30-day family freezer plans.",
    transactionalTarget: 3,
    informationalTarget: 200,
  },
  {
    slug: "small-freezer-optimization",
    name: "Small Freezer Space Optimization & Vertical Tetris",
    shortName: "Small Freezers",
    icon: "📐",
    tagline: "Rescue 25%–40% wasted volume in cramped apartment & kitchen freezers",
    description:
      "Work around compressor humps, ice-maker bins, sloped baskets, and narrow doors with vertical dividers, slim wire bins, and hybrid rigid-plus-flat packing layouts.",
    transactionalTarget: 3,
    informationalTarget: 170,
  },
  {
    slug: "food-expansion-thawing-safety",
    name: "Food Volume Expansion, Thawing & Freezer Burn Science",
    shortName: "Expansion & Safety",
    icon: "❄️",
    tagline: "Headspace math, safe pre-freeze cooling & fridge thaw planning",
    description:
      "Prevent cracked glass lids and freezer burn with exact liquid expansion headspace allowances, safe cooling timelines before stacking, and refrigerator shelf math for multi-day thawing.",
    transactionalTarget: 2,
    informationalTarget: 160,
  },
];

export const CLUSTER_MAP: Record<string, ClusterMeta> = Object.fromEntries(
  CLUSTERS.map((c) => [c.slug, c])
);
