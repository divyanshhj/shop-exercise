import React from "react";
import { type Product } from "../types/product.types";
import { ProductCard } from "./ProductCard";

interface ProductsProps {
  products: Product[];
}

export const Products: React.FC<ProductsProps> = ({ products }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 content-start">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} variant="store" />
      ))}
    </div>
  );
};
