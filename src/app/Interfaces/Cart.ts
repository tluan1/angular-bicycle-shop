import { Bicycle } from "./Bicycle";

export interface CartItem {
  id: string;
  bicycle: Bicycle;
  quantity: number;
  addedAt: Date;
}

export interface Cart {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
}

export interface CartRequest {
  bicycleId: string;
  quantity: number;
}
