export type Product = {
  name: string;
  description: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  {
    name: "Plain Cakes",
    description: "Buttery and lightly sweet, baked in small batches.",
    price: 6,
    image: "/plaincakes.jpeg",
  },
  {
    name: "Chocolate Cakes",
    description: "Rich cocoa flavor with a silky ganache.",
    price: 7,
    image: "/choccakes.jpeg",
  },
  {
    name: "Bakery Treats",
    description: "A rotating selection of sweet treats, made fresh daily.",
    price: 5,
    image: "/image-pops.jpeg",
  },
  {
    name: "Fresh Pastries",
    description: "Croissants, muffins, and hand-folded pastries.",
    price: 4.5,
    image: "/popd.jpeg",
  },
];

export const stats = [
  { value: "5+", label: "Years of baking" },
  { value: "20+", label: "Signature items" },
  { value: "100%", label: "Fresh ingredients" },
];

export const visitInfo = [
  {
    title: "Hours",
    lines: ["Monday – Saturday: 7:00 AM – 6:00 PM", "Sunday: Closed"],
  },
  {
    title: "Find us",
    lines: ["123 Sweet Lane", "Sugar City, ST 12345"],
  },
  {
    title: "Contact",
    lines: ["hello@zainatreats.com", "(555) 123-4567"],
  },
];
