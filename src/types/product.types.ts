export interface Product {
  id: string;
  name: string;
  price: number;
  storage: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
