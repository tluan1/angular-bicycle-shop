import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../Interfaces/Product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private mockProducts: Product[] = [
    {
      id: 1,
      name: 'Xe Đạp Mountain Chất Lượng Cao',
      price: 1500000,
      category: 'Địa hình',
      imageUrl: 'assets/images/DTZ2000.jpg',
      description: 'Khám phá những con đường mới với xe đạp mountain hiện đại',
    },
    {
      id: 2,
      name: 'Xe Đạp Đua Cao Cấp',
      price: 2500000,
      category: 'Đua',
      imageUrl: 'assets/images/hyperrider3.png',
      description: 'Xe đạp đua chuyên dụng cho các vận động viên chuyên nghiệp',
    },
  ];
  constructor() {}
  getFeaturedProducts(): Observable<Product[]> {
    return of(this.mockProducts);
  }
  getProductById(id: number): Observable<Product | undefined> {
    return of(this.mockProducts.find((p) => p.id === id));
  }
  private apiUrl = 'http://localhost:3000/products';
}
