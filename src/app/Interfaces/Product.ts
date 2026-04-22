export interface Product {
[x: string]: any;
  id: number;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  description?: string;
}
