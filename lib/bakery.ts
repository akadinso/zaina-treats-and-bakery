export type Product = {
  name: string;
  description: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  {
    name: "Vanilla Cakes",
    description: "Buttery and lightly sweet, baked in small batches.",
    price: 7,
    image: "/plaincakes.jpeg",
  },
  {
    name: "Chocolate Cakes",
    description: "Rich cocoa flavor with a silky ganache.",
    price: 7,
    image: "/choccakes.jpeg",
  },
  {
    name: "Donuts",
    description: "A rotating selection of sweet treats, made fresh daily.",
    price: 55,
    image: "/image-pops.jpeg",
  },
  {
    name: "Cinammon Pops",
    description: "Croissants, muffins, and hand-folded pastries.",
    price: 25,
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
    lines: ["hello@zainatreats.com", "083 964 2411"],
  },
];
