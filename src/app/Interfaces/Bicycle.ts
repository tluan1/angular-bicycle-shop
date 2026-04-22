export interface Bicycle {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  brand: string;
  type: BicycleType;
  frameSize: string;
  wheelSize: string;
  gears: string;
  brakeType: string;
  weight: string;
  color: string;
  material: string;
  description: string;
  image: string;
  images?: string[];
  rating: number;
  reviews: number;
  stock: number;
  discount?: number;
  createdAt: Date;
  featured: boolean;
}

export type BicycleType = 'Địa hình' | 'Đua' | 'Thành phố(Lai)' | 'Trẻ em' | 'Điện';

export interface BicycleFilter {
  type?: BicycleType;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  frameSize?: string;
  searchTerm?: string;
}
