import React from "react";
import { type CartItem } from "../types/product.types";
import { ProductCard } from "./ProductCard";

interface CartProps {
  items: CartItem[];
  total: number;
  totalItems: number;
  onPlaceOrder: () => void;
}

export const Cart: React.FC<CartProps> = ({
  items,
  total,
  totalItems,
  onPlaceOrder,
}) => {
  return (
    <div className="flex flex-col h-full">
      <div className="border border-gray-400 bg-[#efefef] flex flex-col h-full">
        <div className="p-4 border-b border-gray-400">
          <h2 className="text-[24px] font-bold text-[#4e4e4e]">
            Cart : <span className="text-gray-900">${total}</span>
          </h2>
          <p className="text-[12px] text-gray-600 mt-1">
            Total items: {totalItems}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {items.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Your cart is empty.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="border-b border-gray-300 pb-2 last:border-b-0"
              >
                <ProductCard product={item} variant="cart" />
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="p-3 pt-0">
            <button
              onClick={onPlaceOrder}
              disabled={items.length === 0}
              className="w-full bg-[#6b6659] hover:bg-[#5a554a] disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-2 font-bold tracking-widest text-[16px] uppercase transition-colors"
            >
              Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
