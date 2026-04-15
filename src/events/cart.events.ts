import type { CartItem, Product } from "../types/product.types";

export const CART_ADD_EVENT = "shop:cart:add";
export const CART_REMOVE_EVENT = "shop:cart:remove";

export type CartAddEvent = CustomEvent<Product>;
export type CartRemoveEvent = CustomEvent<CartItem>;
