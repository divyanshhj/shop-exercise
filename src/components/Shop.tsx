import React, { useEffect, useMemo, useState } from "react";
import { productsData } from "../data";
import {
  CART_ADD_EVENT,
  CART_REMOVE_EVENT,
  type CartAddEvent,
  type CartRemoveEvent,
} from "../events/cart.events";
import type { CartItem } from "../types/product.types";
import { Products } from "./Products";
import { Cart } from "./Cart";
import { OrderSummary } from "./OrderSummary";

export const Shop: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showSummary, setShowSummary] = useState(false);

  const { cartTotal, totalItems } = useMemo(() => {
    return cartItems.reduce(
      (acc, item) => {
        acc.cartTotal += Number(item.price) * item.quantity;
        acc.totalItems += item.quantity;
        return acc;
      },
      { cartTotal: 0, totalItems: 0 },
    );
  }, [cartItems]);

  useEffect(() => {
    const addToCart = (event: Event) => {
      const product = (event as CartAddEvent).detail;
      setCartItems((prev) => {
        const existingItem = prev.find((item) => item.id === product.id);

        if (existingItem) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        }

        return [...prev, { ...product, quantity: 1 }];
      });
    };

    const removeFromCart = (event: Event) => {
      const cartItem = (event as CartRemoveEvent).detail;
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.id === cartItem.id
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    };

    window.addEventListener(CART_ADD_EVENT, addToCart);
    window.addEventListener(CART_REMOVE_EVENT, removeFromCart);

    return () => {
      window.removeEventListener(CART_ADD_EVENT, addToCart);
      window.removeEventListener(CART_REMOVE_EVENT, removeFromCart);
    };
  }, []);

  const handlePlaceOrder = () => {
    if (cartItems.length > 0) setShowSummary(true);
  };

  const handleCloseSummary = () => {
    setShowSummary(false);
  };

  const handleConfirmandCloseSummary = () => {
    setShowSummary(false);
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-[#efefef] p-6 font-serif">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          <div className="lg:col-span-2">
            <Products products={productsData} />
          </div>

          <div className="lg:col-span-1 h-[calc(100vh-3rem)]">
            <Cart
              items={cartItems}
              total={cartTotal}
              totalItems={totalItems}
              onPlaceOrder={handlePlaceOrder}
            />
          </div>
        </div>
      </div>

      {showSummary && (
        <OrderSummary
          items={cartItems}
          total={cartTotal}
          totalItems={totalItems}
          onClose={handleCloseSummary}
          onConfirm={handleConfirmandCloseSummary}
        />
      )}
    </div>
  );
};
