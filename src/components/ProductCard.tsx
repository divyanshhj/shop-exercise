import React from "react";
import { CART_ADD_EVENT, CART_REMOVE_EVENT } from "../events/cart.events";
import { type CartItem, type Product } from "../types/product.types";

interface ProductCardProps {
  product: Product | CartItem;
  variant?: "store" | "cart" | "summary";
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = "store",
}) => {
  const isStore = variant === "store";
  const isCart = variant === "cart";
  const isSummary = variant === "summary";
  const itemQuantity = "quantity" in product ? product.quantity : 1;

  const handleAction = () => {
    if (isStore) {
      window.dispatchEvent(
        new CustomEvent(CART_ADD_EVENT, { detail: product }),
      );
    }

    if (isCart) {
      window.dispatchEvent(
        new CustomEvent(CART_REMOVE_EVENT, { detail: product as CartItem }),
      );
    }
  };

  return (
    <div
      className={`flex border border-gray-400 bg-[#efefef] ${isStore ? "p-4 min-h-[168px]" : "p-2"} ${isCart ? "border-0" : ""} gap-3`}
    >
      <div
        className={`flex-shrink-0 ${isStore ? "w-[102px] h-[130px]" : "w-[90px] h-[110px]"} bg-transparent overflow-hidden flex items-center justify-center`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className={`flex flex-col flex-grow `}>
        <div className={`${isStore ? "" : "flex justify-between gap-5"}`}>
          <div>
            <h3 className={`text-[18px] font-semibold text-[#4e4e4e]`}>
              {product.name}
            </h3>
            <p className={`text-[#525252] mt-1 text-[14px]`}>
              <span className="font-bold">${product.price}</span>
              <span className={`ml-1 font-bold`}>({product.storage})</span>
            </p>
          </div>

          {!isStore && (
            <p className="text-[11px] text-gray-700 mt-1 font-semibold">
              Qty: {itemQuantity}
            </p>
          )}
        </div>

        {!isSummary && (
          <div className={isStore ? "mt-3" : "mt-2"}>
            <button
              onClick={handleAction}
              className={`uppercase font-bold tracking-wide transition-colors ${
                isStore
                  ? "bg-[#6b6659] hover:bg-[#585347] text-white py-2 px-3 text-[13px]"
                  : "bg-[#e9e9e9] hover:bg-[#dddddd] text-[#b02828] py-1 px-2 text-[10px] border border-gray-400 w-full max-w-[180px]"
              }`}
            >
              {isStore ? "Add to Cart" : "Remove"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
