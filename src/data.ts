import { type Product } from "./types/product.types";

export const productsData: Product[] = [
  {
    id: "p1",
    name: "Iphone 11 Pro (Silver)",
    price: 999,
    storage: "64gb",
    image: "../product-images/silver.jpg",
  },
  {
    id: "p2",
    name: "Iphone 11 Pro (Grey)",
    price: 1199,
    storage: "128gb",
    image: "../product-images/grey.jpg",
  },
  {
    id: "p3",
    name: "Iphone 11 Pro (Gold)",
    price: 1399,
    storage: "256gb",
    image: "../product-images/gold.jpg",
  },
  {
    id: "p4",
    name: "Iphone 11 Pro (Midnight Green)",
    price: 1599,
    storage: "512gb",
    image: "../product-images/green.jpg",
  },
];
