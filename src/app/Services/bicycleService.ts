import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Bicycle, BicycleFilter } from '../Interfaces/Bicycle';


@Injectable({
  providedIn: 'root',
})
export class BicycleService {
  // Dữ liệu giả lập khớp với Interface Bicycle
  private mockBicycles: Bicycle[] = [
    {
      id: '1',
      name: 'Xe Đạp Mountain Chất Lượng Cao',
      price: 1500000,
      brand: 'DTZ2000',
      type: 'Địa hình',
      frameSize: 'M',
      wheelSize: '27.5',
      image: 'images/DTZ2000.jpg',
      featured: true,
      description: 'Khám phá những con đường mới với xe đạp mountain hiện đại',
      gears: '',
      brakeType: '',
      weight: '',
      color: '',
      material: '',
      rating: 0,
      reviews: 0,
      stock: 0,
      createdAt: new Date()
    },
    {
      id: '2',
      name: 'Xe Đạp Đua Cao Cấp',
      price: 2500000,
      brand: 'Trek',
      type: 'Đua',
      frameSize: 'L',
      wheelSize: '700c',
      image: 'images/hyperrider3.png',
      featured: true,
      description: 'Xe đạp đua chuyên dụng cho các vận động viên chuyên nghiệp',
      gears: '',
      brakeType: '',
      weight: '',
      color: '',
      material: '',
      rating: 0,
      reviews: 0,
      stock: 0,
      createdAt: new Date()
    },
    {
      id: '3',
      name: 'Xe Đạp Điện Hiện Đại',
      price: 3500000,
      brand: 'Specialized',
      type: 'Điện',
      frameSize: 'M',
      wheelSize: '27.5',
      image: 'images/dien1.jpg',
      featured: true,
      description: 'Đi lại tiện lợi với công nghệ điện hiện đại',
      gears: '',
      brakeType: '',
      weight: '',
      color: '',
      material: '',
      rating: 0,
      reviews: 0,
      stock: 0,
      createdAt: new Date()
    },
    {
      id: '4',
      name: 'Xe Đạp Thành Phố Lai',
      price: 2000000,
      brand: 'Canyon',
      type: 'Thành phố(Lai)',
      frameSize: 'M',
      wheelSize: '27.5',
      image: 'images/citybike1.jpg',
      featured: true,
      description: 'Xe đạp thành phố tiện lợi cho việc di chuyển hàng ngày',
      gears: '',
      brakeType: '',
      weight: '',
      color: '',
      material: '',
      rating: 0,
      reviews: 0,
      stock: 0,
      createdAt: new Date()
    },
    {
      id: '5',
      name: 'Xe Đạp Trẻ Em An Toàn',
      price: 1000000,
      brand: 'Jinhu',
      type: 'Trẻ em',
      frameSize: 'S',
      wheelSize: '20',
      image: 'images/treem1.jpg',
      featured: true,
      description: 'Xe đạp an toàn cho trẻ em từ 3-10 tuổi',
      gears: '',
      brakeType: '',
      weight: '',
      color: '',
      material: '',
      rating: 0,
      reviews: 0,
      stock: 0,
      createdAt: new Date()
    },
    {
      id: '6',
      name: 'Xe Đạp Địa Hình Cơ Bản',
      price: 1200000,
      brand: 'Giant',
      type: 'Đua',
      frameSize: 'M',
      wheelSize: '27.5',
      image: 'images/Xe-dap-dua-Giant-iride-UXRSS2020.jpg',
      featured: false,
      description: 'Xe đạp địa hình cơ bản phù hợp cho người mới bắt đầu',
      gears: '',
      brakeType: '',
      weight: '',
      color: '',
      material: '',
      rating: 0,
      reviews: 0,
      stock: 0,
      createdAt: new Date()
    }
  ];

  constructor() {} // Loại bỏ HttpClient để không gọi tới port 3000

  // 1. Lấy tất cả xe đạp (có hỗ trợ lọc cục bộ)
  getAllBicycles(filter?: BicycleFilter): Observable<Bicycle[]> {
    let filtered = [...this.mockBicycles];

    if (filter) {
      if (filter.type) {
        filtered = filtered.filter((b) => b.type === filter.type);
      }
      if (filter.brand) {
        filtered = filtered.filter((b) => b.brand === filter.brand);
      }
      if (filter.searchTerm) {
        filtered = filtered.filter((b) =>
          b.name.toLowerCase().includes(filter.searchTerm!.toLowerCase()),
        );
      }
    }
    return of(filtered);
  }

  // 2. Lấy chi tiết xe theo ID
  getBicycleById(id: string): Observable<Bicycle | undefined> {
    return of(this.mockBicycles.find((b) => b.id === id));
  }

  // 3. Lấy danh sách sản phẩm nổi bật (Hiển thị ở Trang Chủ)
  getFeaturedBicycles(): Observable<Bicycle[]> {
    return of(this.mockBicycles.filter((b) => b.featured));
  }

  // 4. Lấy danh sách các hãng xe duy nhất
  getBrands(): Observable<string[]> {
    const brands = Array.from(new Set(this.mockBicycles.map((b) => b.brand)));
    return of(brands);
  }

  // 5. Tìm kiếm xe đạp
  searchBicycles(searchTerm: string): Observable<Bicycle[]> {
    const results = this.mockBicycles.filter((b) =>
      b.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
    return of(results);
  }
}
