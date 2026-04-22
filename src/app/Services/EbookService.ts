import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Ebook } from '../Interfaces/Ebook';
@Injectable({
  providedIn: 'root',
})
export class EbookService {
  onSearch(arg0: string) {
    throw new Error('Method not implemented.');
  }
  books() {
    throw new Error('Method not implemented.');
  }
  private mockEbooks: Ebook[] = [
    {
      id: '1',
      title: 'Hướng dẫn bảo trì xe đạp chuyên sâu',
      author: 'Bike Store Academy',
      category: 'Kỹ thuật',
      thumbnail: 'images/sddefault.jpg',
      description: 'Tất cả những gì bạn cần biết để chăm sóc chiếc xe đạp của mình tại nhà.',
    },
    {
      id: '2',
      title: 'Top 50 cung đường phượt bằng xe đạp tại Việt Nam',
      author: 'Phượt Thủ Xuyên Việt',
      category: 'Du lịch',
      thumbnail: 'images/Phuot.jpg',
      description: 'Khám phá vẻ đẹp Việt Nam qua những vòng bánh xe.',
    },
  ];

  constructor() {}

  // 1. Lấy tất cả Ebook
  getAllEbooks(): Observable<Ebook[]> {
    return of(this.mockEbooks);
  }

  // 2. Lấy Ebook theo ID
  getEbookById(id: string): Observable<Ebook | undefined> {
    return of(this.mockEbooks.find((e) => e.id === id));
  }

  // 3. Tìm kiếm Ebook theo tên
  searchEbooks(searchTerm: string): Observable<Ebook[]> {
   const results = this.mockEbooks.filter((e) =>
      e.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return of(results);
  }

  // 4. Lấy Ebook theo danh mục
  getByCategory(category: string): Observable<Ebook[]> {
    const filtered = this.mockEbooks.filter((e) => e['category'] === category);
    return of(filtered);
  }

  // 5. Giả lập tải Ebook (Trả về một thông báo thay vì link API)
  downloadEbook(id: string): void {
    console.log(`Bắt đầu tải Ebook có ID: ${id}`);
    alert('Hệ thống đang chuẩn bị file PDF cho bạn. Vui lòng chờ trong giây lát!');
  }

  // 6. Lấy danh sách danh mục hiện có
  getCategories(): Observable<string[]> {
    const categories = ['Kỹ thuật', 'Du lịch', 'Sức khỏe', 'Cẩm nang'];
    return of(categories);
  }
}
