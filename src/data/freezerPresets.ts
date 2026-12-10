export interface DrawerZonePreset {
  name: string;
  widthIn: number;
  depthIn: number;
  heightIn: number;
  taperLossPct: number;
}

export interface FreezerPreset {
  id: string;
  label: string;
  subtitle: string;
  zones: DrawerZonePreset[];
}

export const FREEZER_PRESETS: FreezerPreset[] = [
  {
    id: "french-door-bottom",
    label: "French-Door Bottom Drawer",
    subtitle: "33–36 in fridge: sliding upper tray + deep lower basket",
    zones: [
      { name: "Upper Sliding Tray", widthIn: 26, depthIn: 14.5, heightIn: 4.5, taperLossPct: 6 },
      { name: "Deep Lower Basket", widthIn: 25, depthIn: 13.5, heightIn: 8.5, taperLossPct: 12 },
    ],
  },
  {
    id: "side-by-side-shelves",
    label: "Side-by-Side Narrow Shelves",
    subtitle: "3 main narrow shelves (10.5 in wide) — high vertical stack",
    zones: [
      { name: "Top Main Shelf", widthIn: 10.5, depthIn: 14.5, heightIn: 7.5, taperLossPct: 4 },
      { name: "Middle Shelf", widthIn: 10.5, depthIn: 14.5, heightIn: 8.0, taperLossPct: 4 },
      { name: "Lower Pull-Out Bin", widthIn: 9.8, depthIn: 13.5, heightIn: 7.0, taperLossPct: 10 },
    ],
  },
  {
    id: "top-freezer-deck",
    label: "Standard Top-Freezer",
    subtitle: "18 cu ft apartment/family fridge with 2 main decks",
    zones: [
      { name: "Lower Freezer Deck", widthIn: 24, depthIn: 14, heightIn: 6.5, taperLossPct: 4 },
      { name: "Upper Wire Shelf", widthIn: 24, depthIn: 13, heightIn: 6.0, taperLossPct: 5 },
    ],
  },
  {
    id: "chest-5cuft",
    label: "5.0 cu ft Compact Chest Freezer",
    subtitle: "Main deep floor + compressor step shelf",
    zones: [
      { name: "Deep Floor Cavity", widthIn: 15, depthIn: 15, heightIn: 23, taperLossPct: 5 },
      { name: "Compressor Step Zone", widthIn: 9, depthIn: 15, heightIn: 14, taperLossPct: 5 },
    ],
  },
  {
    id: "chest-7cuft",
    label: "7.0 cu ft Family Chest Freezer",
    subtitle: "Deep main bay + step deck (ideal for 14–30 day batch cooking)",
    zones: [
      { name: "Deep Main Bay", widthIn: 22, depthIn: 15.5, heightIn: 24, taperLossPct: 5 },
      { name: "Compressor Step Deck", widthIn: 10, depthIn: 15.5, heightIn: 15, taperLossPct: 5 },
    ],
  },
  {
    id: "upright-14cuft",
    label: "14.0 cu ft Upright Deep Freezer",
    subtitle: "2 dedicated batch-cooking shelves + bottom pull-out bin",
    zones: [
      { name: "Batch Shelf #1", widthIn: 22.5, depthIn: 15.5, heightIn: 9.5, taperLossPct: 3 },
      { name: "Batch Shelf #2", widthIn: 22.5, depthIn: 15.5, heightIn: 9.5, taperLossPct: 3 },
      { name: "Bottom Storage Bin", widthIn: 21, depthIn: 14, heightIn: 8.5, taperLossPct: 10 },
    ],
  },
  {
    id: "apartment-mini",
    label: "Apartment / Mini-Freezer Box",
    subtitle: "Compact 1.8 cu ft upper freezer box",
    zones: [
      { name: "Main Compact Box", widthIn: 15.5, depthIn: 11.5, heightIn: 7.5, taperLossPct: 6 },
    ],
  },
];

export interface ContainerSpec {
  id: string;
  label: string;
  category: "rigid" | "silicone-brick" | "flat-bag";
  outerW: number;
  outerD: number;
  outerH: number;
  nominalOz: number;
  adultPortionsPerUnit: number;
  packSize: number;
  amazonQueryUS: string;
  amazonQueryES: string;
  note: string;
}

export const CONTAINER_SPECS: ContainerSpec[] = [
  {
    id: "rigid-16oz",
    label: "16-oz Stackable Rectangular (Single Lunch)",
    category: "rigid",
    outerW: 6.4,
    outerD: 4.5,
    outerH: 2.3,
    nominalOz: 16,
    adultPortionsPerUnit: 1,
    packSize: 10,
    amazonQueryUS: "16 oz rectangular stackable freezer meal prep containers BPA free",
    amazonQueryES: "recipientes rectangulares 500ml apilables congelador meal prep",
    note: "Best for individual lunches & toddler-plus-adult splits",
  },
  {
    id: "rigid-24oz",
    label: "24-oz Stackable Glass/PP (Hearty Single)",
    category: "rigid",
    outerW: 7.3,
    outerD: 5.3,
    outerH: 2.5,
    nominalOz: 24,
    adultPortionsPerUnit: 1.5,
    packSize: 8,
    amazonQueryUS: "24 oz stackable glass freezer meal prep containers rectangular",
    amazonQueryES: "tuppers cristal 750ml apilables congelador rectangulares",
    note: "Sweet spot for hearty stews, grain bowls & 1.5 portions",
  },
  {
    id: "rigid-32oz",
    label: "32-oz Stackable Glass/PP (2-Adult Entrée)",
    category: "rigid",
    outerW: 8.1,
    outerD: 6.1,
    outerH: 2.8,
    nominalOz: 32,
    adultPortionsPerUnit: 2,
    packSize: 6,
    amazonQueryUS: "32 oz rectangular glass freezer containers locking lid",
    amazonQueryES: "recipientes cristal 1 litro rectangulares congelador hermeticos",
    note: "Holds 2 full adult servings (or 1 adult + 2 kids) with 10% headspace",
  },
  {
    id: "rigid-64oz",
    label: "64-oz Family Casserole Box (4-Person Dinner)",
    category: "rigid",
    outerW: 9.2,
    outerD: 7.2,
    outerH: 3.4,
    nominalOz: 64,
    adultPortionsPerUnit: 4,
    packSize: 4,
    amazonQueryUS: "64 oz rectangular glass casserole freezer container with lid",
    amazonQueryES: "fuente cristal 2 litros tapa hermetica congelador horno",
    note: "Full family-of-4 baked pasta, enchiladas, or chili night",
  },
  {
    id: "silicone-1cup-brick",
    label: "1-Cup (8-oz) Silicone Frozen Bricks (Popped & Bagged)",
    category: "silicone-brick",
    outerW: 4.5,
    outerD: 2.6,
    outerH: 2.1,
    nominalOz: 8,
    adultPortionsPerUnit: 0.75,
    packSize: 2,
    amazonQueryUS: "Souper Cubes 1 cup silicone freezing tray with lid 2 pack",
    amazonQueryES: "bandeja silicona congelar porciones 250ml con tapa",
    note: "Zero lid-rim waste once transferred to reusable gallon bags",
  },
  {
    id: "silicone-2cup-brick",
    label: "2-Cup (16-oz) Silicone Soup/Stew Bricks (Popped & Bagged)",
    category: "silicone-brick",
    outerW: 5.2,
    outerD: 4.4,
    outerH: 2.3,
    nominalOz: 16,
    adultPortionsPerUnit: 1.25,
    packSize: 2,
    amazonQueryUS: "Souper Cubes 2 cup silicone freezer tray with lid",
    amazonQueryES: "molde silicona congelar sopa guisos 500ml con tapa",
    note: "Packs ~35% denser than rigid tubs while keeping exact portion sizing",
  },
  {
    id: "flat-quart-bag",
    label: "Lay-Flat Reusable Quart Bag (0.85 in Thick, Filed)",
    category: "flat-bag",
    outerW: 7.2,
    outerD: 7.0,
    outerH: 0.9,
    nominalOz: 24,
    adultPortionsPerUnit: 1.5,
    packSize: 6,
    amazonQueryUS: "reusable lay flat quart freezer bags silicone PEVA leakproof",
    amazonQueryES: "bolsas congelador reutilizables silicona planas 1 litro",
    note: "File vertically like books inside a bin for instant FIFO access",
  },
  {
    id: "flat-gallon-bag",
    label: "Lay-Flat Reusable Gallon Bag (1.1 in Thick, Family)",
    category: "flat-bag",
    outerW: 10.2,
    outerD: 9.8,
    outerH: 1.15,
    nominalOz: 64,
    adultPortionsPerUnit: 4,
    packSize: 4,
    amazonQueryUS: "reusable lay flat gallon freezer bags silicone heavy duty",
    amazonQueryES: "bolsas congelador reutilizables grandes silicona planas",
    note: "Maximum cubic-inch efficiency for 4-to-6-person family soups & meats",
  },
];
