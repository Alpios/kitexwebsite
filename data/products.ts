import { ProductCategory, Product } from "../types";

export const productCategories = [
  {
    id: "pneumatic-cylinders-valves",
    slug: "pneumatic-cylinders-valves",
    title: "Pneumatic Cylinders & Valves",
    shortDescription: "ISO standard double-acting pneumatic cylinders, directional control solenoid valves, modular valve manifolds, FRL air preparation units, speed controllers, and quick-connect push-in fittings for automated industrial systems.",
    image: "/images/products/pneumatic-cylinders-valves.jpg",
    iconName: "Wind"
  },
  {
    id: "pump-spare-parts",
    slug: "pump-spare-parts",
    title: "Pump Spare Parts",
    shortDescription: "High-performance replacement impellers, mechanical shaft seals, wear rings, casing gaskets, rotors, carbon vanes, and maintenance overhaul kits for industrial centrifugal, vacuum, and positive displacement pumps.",
    image: "/images/products/pump-spare-parts.jpg",
    iconName: "Activity"
  },
  {
    id: "bearings-cam-followers",
    slug: "bearings-cam-followers",
    title: "Bearings & Cam Followers",
    shortDescription: "Precision deep groove ball bearings, spherical roller bearings, tapered roller bearings, pillow block housing units, needle roller bearings, and heavy-duty stud type cam followers for rotating machinery.",
    image: "/images/products/bearings-cam-followers.jpg",
    iconName: "Disc"
  },
  {
    id: "seals-orings",
    slug: "seals-orings",
    title: "Mechanical Seals, Oil Seals & O-Rings",
    shortDescription: "Single and double cartridge mechanical pump seals, rotary shaft oil seals, elastomeric Viton and NBR O-rings, hydraulic wiper seals, and custom sealing gaskets for zero fluid leakage.",
    image: "/images/products/seals-orings.jpg",
    iconName: "Lock"
  },
  {
    id: "cooling-fans-blowers",
    slug: "cooling-fans-blowers",
    title: "Cooling Fans & Blowers",
    shortDescription: "Industrial AC and DC axial cooling fans, centrifugal blowers, cross-flow fan assemblies, cabinet ventilation impellers, and heat extraction units designed for continuous duty industrial machinery.",
    image: "/images/products/cooling-fans-blowers.jpg",
    iconName: "Wind"
  },
  {
    id: "belts",
    slug: "belts",
    title: "Belts",
    shortDescription: "Rubber and polyurethane timing belts, V-belts, ribbed transmission belts, flat power transmission belts, PVC and PU conveyor belting, and custom-sliced industrial power belting for drive systems.",
    image: "/images/products/belts.jpg",
    iconName: "Repeat"
  },
  {
    id: "motors-drives",
    slug: "motors-drives",
    title: "Motors & Drives",
    shortDescription: "High-efficiency three-phase AC induction electric motors, permanent magnet DC motors, industrial servo motors, and Variable Frequency Drive (VFD) electronic inverters for precise speed and torque control.",
    image: "/images/products/motors-drives.jpg",
    iconName: "Zap"
  },
  {
    id: "sensors",
    slug: "sensors",
    title: "Sensors",
    shortDescription: "Inductive proximity sensors, photoelectric retro-reflective switches, optical rotary encoders, ultrasonic distance sensors, limit switches, and digital temperature control modules for automated machinery.",
    image: "/images/products/sensors.jpg",
    iconName: "Eye"
  },
  {
    id: "industrial-blades",
    slug: "industrial-blades",
    title: "Industrial Blades",
    shortDescription: "High-carbon steel and carbide circular slitting blades, packaging cut-off knives, polyurethane doctor blades, tooth perforating blades, and custom machine cutlery for paper, film, and foil converting.",
    image: "/images/products/industrial-blades.jpg",
    iconName: "Layers"
  },
  {
    id: "printing-packaging-spares",
    slug: "printing-packaging-spares",
    title: "Printing & Packaging Machine Spare Parts",
    shortDescription: "OEM-compatible print cylinder rubber rollers, mechanical feeder grippers, pneumatic suction cups, heating cartridge elements, Teflon sealing tapes, and packaging form-fill-seal (FFS) jaw sealers.",
    image: "/images/products/printing-packaging-spares.jpg",
    iconName: "Printer"
  }
] as const satisfies readonly ProductCategory[];

export type ProductCategorySlug = (typeof productCategories)[number]["slug"];

export function findProductCategory(value: string | null) {
  // Accept links created when the RFQ select used titles as its values.
  return productCategories.find((category) => category.slug === value || category.title === value);
}

export const sampleProducts: Product[] = [
  {
    id: "p1",
    name: "Deep Groove Ball Bearing 6204-2RSH",
    category: "bearings-cam-followers",
    brand: "SKF",
    partNumber: "6204-2RSH",
    description: "Deep groove ball bearing with rubber seals on both sides, engineered for high reliability and low friction.",
    specifications: {
      "Inside Diameter": "20 mm",
      "Outside Diameter": "47 mm",
      "Width": "14 mm"
    }
  },
  {
    id: "p2",
    name: "Double Acting Pneumatic Cylinder DSBC",
    category: "pneumatic-cylinders-valves",
    brand: "Festo",
    partNumber: "DSBC-50-100-PPVA-N3",
    description: "ISO 15552 standard cylinder with self-adjusting pneumatic end-position cushioning for automation processes.",
    specifications: {
      "Bore Size": "50 mm",
      "Stroke Length": "100 mm"
    }
  }
];
