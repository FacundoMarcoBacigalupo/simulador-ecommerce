export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  image: string;
};

export type CartItem = {
  productId: number;
  quantity: number;
};

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  createdAt: string;
};
