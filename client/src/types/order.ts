import type { CartItem } from "../utils/cartStorage";

export interface Order {
  id?: number;      
  email: string;
  phone: string;
  address: string;
  items: CartItem[];
}
