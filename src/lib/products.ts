// Sample product data — this will later be replaced by CSV/database import
// Each product represents a wholesaler SKU that we retail

export interface Product {
  slug: string;
  sku: string;
  name: string;
  category: "curtains" | "blinds";
  subcategory: string;
  description: string;
  material: string;
  colors: string[];
  dimensions: string;
  features: string[];
  priceRange: string;
  image: string;
  wholesaler: string;
}

export const products: Product[] = [
  {
    slug: "blk-001-premium-blackout-curtain",
    sku: "BLK-001",
    name: "Premium Blackout Curtain — Triple Weave",
    category: "curtains",
    subcategory: "Blackout Curtains",
    description:
      "100% blackout triple-weave curtain fabric, ideal for hotel rooms, bedrooms, and media rooms. Blocks 99.9% of light with thermal insulation properties. Available in 12 designer colors to suit any interior scheme.",
    material: "100% Polyester Triple Weave",
    colors: ["Ivory White", "Charcoal Grey", "Navy Blue", "Champagne Gold", "Forest Green", "Burgundy"],
    dimensions: "Available in 54\" and 108\" width rolls",
    features: ["99.9% light blocking", "Thermal insulation", "Fire-retardant (BS 5867)", "Machine washable", "Suitable for hotel use"],
    priceRange: "Contact for pricing",
    image: "/products/blackout-curtain.jpg",
    wholesaler: "Wholesaler A",
  },
  {
    slug: "shr-045-sheer-voile-curtain",
    sku: "SHR-045",
    name: "Luxury Sheer Voile Curtain",
    category: "curtains",
    subcategory: "Sheer Curtains",
    description:
      "Elegant sheer voile curtain fabric with a soft drape. Perfect for living rooms, hotel lobbies, and reception areas. Allows natural light while maintaining privacy.",
    material: "100% Polyester Voile",
    colors: ["Pure White", "Off White", "Cream", "Light Grey"],
    dimensions: "Available in 118\" width rolls",
    features: ["Light filtering", "UV protection", "Soft drape", "Easy care", "Wrinkle resistant"],
    priceRange: "Contact for pricing",
    image: "/products/sheer-voile.jpg",
    wholesaler: "Wholesaler A",
  },
  {
    slug: "rll-102-roller-blind-sunscreen",
    sku: "RLL-102",
    name: "Motorized Roller Blind — 3% Sunscreen",
    category: "blinds",
    subcategory: "Roller Blinds",
    description:
      "Premium motorized roller blind with 3% openness sunscreen fabric. Ideal for office buildings, hotel rooms, and modern homes. Reduces glare while maintaining outward visibility.",
    material: "PVC-coated Fiberglass",
    colors: ["White", "Grey", "Charcoal", "Beige", "Bronze"],
    dimensions: "Custom cut up to 3m width",
    features: ["Motorized (Somfy/Dooya compatible)", "3% openness factor", "UV blocking", "Fire retardant", "Easy to clean"],
    priceRange: "Contact for pricing",
    image: "/products/roller-blind.jpg",
    wholesaler: "Wholesaler B",
  },
  {
    slug: "vnt-088-venetian-blind-aluminium",
    sku: "VNT-088",
    name: "Aluminium Venetian Blind — 25mm Slat",
    category: "blinds",
    subcategory: "Venetian Blinds",
    description:
      "Classic aluminium venetian blind with 25mm slats. Durable, low maintenance, and perfect for offices, clinics, and commercial spaces. Precise light control with tilt mechanism.",
    material: "Aluminium Alloy",
    colors: ["Silver", "White", "Gold", "Black", "Wooden Finish"],
    dimensions: "Custom cut up to 2.4m width",
    features: ["25mm slat width", "Precise tilt control", "Anti-static coating", "Moisture resistant", "10-year warranty"],
    priceRange: "Contact for pricing",
    image: "/products/venetian-blind.jpg",
    wholesaler: "Wholesaler B",
  },
  {
    slug: "dim-201-dimout-curtain-linen",
    sku: "DIM-201",
    name: "Dimout Curtain — Linen Texture",
    category: "curtains",
    subcategory: "Dimout Curtains",
    description:
      "Elegant dimout curtain with natural linen texture. Blocks 85-90% of light while maintaining a soft, sophisticated look. Popular for hotel suites and upscale residential projects.",
    material: "Polyester-Linen Blend",
    colors: ["Natural Linen", "Stone Grey", "Dusty Rose", "Sage Green", "Ocean Blue"],
    dimensions: "Available in 54\" and 118\" width rolls",
    features: ["85-90% light blocking", "Linen texture", "Thermal properties", "Fadeproof", "Suitable for high-traffic areas"],
    priceRange: "Contact for pricing",
    image: "/products/dimout-linen.jpg",
    wholesaler: "Wholesaler C",
  },
  {
    slug: "zeb-033-zebra-blind-dual",
    sku: "ZEB-033",
    name: "Zebra Blind — Dual Layer Day/Night",
    category: "blinds",
    subcategory: "Zebra Blinds",
    description:
      "Versatile zebra (combi) blind with alternating sheer and opaque stripes. Allows seamless transition between privacy and light control. Modern design for contemporary spaces.",
    material: "Polyester Fabric",
    colors: ["White", "Cream", "Grey", "Brown", "Black"],
    dimensions: "Custom cut up to 3m width",
    features: ["Dual layer control", "Day/night function", "Child-safe mechanism", "Easy installation", "Motorization available"],
    priceRange: "Contact for pricing",
    image: "/products/zebra-blind.jpg",
    wholesaler: "Wholesaler C",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: "curtains" | "blinds"): Product[] {
  return products.filter((p) => p.category === category);
}

export function getAllProducts(): Product[] {
  return products;
}
