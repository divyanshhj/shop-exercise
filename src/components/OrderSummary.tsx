import React from "react";
import { type CartItem } from "../types/product.types";
import { ProductCard } from "./ProductCard";

interface OrderSummaryProps {
  items: CartItem[];
  total: number;
  totalItems: number;
  onClose: () => void;
  onConfirm: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  items,
  total,
  totalItems,
  onClose,
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4">
      <div className="bg-[#efefef] max-w-4xl w-full shadow-xl overflow-hidden flex flex-col max-h-[90vh] border border-gray-500">
        <div className="p-4 border-b border-gray-400 bg-[#e6e6e6] flex justify-between items-center">
          <h2 className="text-3xl font-bold text-[#4e4e4e]">Order Summary</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 font-bold text-2xl"
          >
            &times;
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1 space-y-3">
          {items.map((item) => (
            <ProductCard key={item.id} product={item} variant="summary" />
          ))}
        </div>

        <div className="p-4 border-t border-gray-400 bg-[#e6e6e6]">
          <div className="text-lg font-semibold text-gray-700 space-y-1">
            <p>
              Products: <span className="font-bold">{items.length}</span>
            </p>
            <p>
              Total items: <span className="font-bold">{totalItems}</span>
            </p>
            <p>
              Total value: <span className="font-bold">${total}</span>
            </p>
          </div>
          <button
            onClick={onConfirm}
            className="w-full mt-4 bg-[#6b6659] hover:bg-[#5a554a] text-white py-3 font-bold uppercase tracking-wider"
          >
            Confirm & Close
          </button>
        </div>
      </div>
    </div>
  );
};
