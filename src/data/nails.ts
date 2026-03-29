export type NailDesign = {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  // mesh gradient colors sampled from each photo
  colors: [string, string, string, string];
  // path under /public
  imagePath: string;
  // bento sizing hint
  size: "1x1" | "1x2" | "2x1" | "2x2";
};

export const nailDesigns: NailDesign[] = [
  {
    id: "chrome-aura",
    title: "Chrome Aura",
    subtitle: "Teal chrome with glitter accent",
    tags: ["Chrome", "Abstract", "Glitter"],
    colors: ["#2D9B7E", "#1A6B4A", "#A8D5C8", "#C8E8E0"],
    imagePath: "/nails/nail-01.jpg",
    size: "2x2",
  },
  {
    id: "butterfly-bloom",
    title: "Butterfly Bloom",
    subtitle: "Lavender shimmer with butterfly art",
    tags: ["Floral", "Abstract", "Pastel"],
    colors: ["#C8A8E9", "#E8D0F8", "#F8F0FF", "#B890D8"],
    imagePath: "/nails/nail-02.jpg",
    size: "1x2",
  },
  {
    id: "royal-stripe",
    title: "Royal Stripe",
    subtitle: "Cobalt blue with red diagonal accents",
    tags: ["Abstract", "Bold"],
    colors: ["#1A2ACC", "#0F1A99", "#CC1A2A", "#2233EE"],
    imagePath: "/nails/nail-03.jpg",
    size: "1x1",
  },
  {
    id: "mauve-dream",
    title: "Mauve Dream",
    subtitle: "Soft mauve with floral embellishments",
    tags: ["Floral", "Pastel", "Abstract"],
    colors: ["#9B7BB0", "#C4AADB", "#E0D0F0", "#7A5A90"],
    imagePath: "/nails/nail-04.jpg",
    size: "1x1",
  },
  {
    id: "gem-royale",
    title: "Gem Royale",
    subtitle: "Crystal embellishments on holographic base",
    tags: ["Chrome", "Abstract", "Glitter"],
    colors: ["#B8A8D0", "#5BB8DB", "#E8A0B0", "#D0C8E8"],
    imagePath: "/nails/nail-05.jpg",
    size: "2x1",
  },
  {
    id: "liquid-marble",
    title: "Liquid Marble",
    subtitle: "Gray marble with sky blue brushstroke",
    tags: ["Abstract", "Chrome"],
    colors: ["#708090", "#87CEEB", "#F0F0F8", "#4A5A6A"],
    imagePath: "/nails/nail-06.jpg",
    size: "1x2",
  },
  {
    id: "galaxy-nebula",
    title: "Galaxy Nebula",
    subtitle: "Pink-purple galaxy with gold speckles",
    tags: ["Abstract", "Glitter", "Pastel"],
    colors: ["#E86CA0", "#9B5EB8", "#F0A8C8", "#6A3A88"],
    imagePath: "/nails/nail-07.jpg",
    size: "1x1",
  },
];

export const allTags = [
  "All",
  "Chrome",
  "Floral",
  "French",
  "Abstract",
  "Seasonal",
  "Glitter",
  "Pastel",
  "Bold",
];
