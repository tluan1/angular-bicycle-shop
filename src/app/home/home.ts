import { Component, OnInit } from '@angular/core';
import { Bicycle } from '../Interfaces/Bicycle';
import { Ebook } from '../Interfaces/Ebook';
import { Router, RouterModule } from '@angular/router';
import { EbookService } from '../Services/EbookService';
import { BicycleService } from '../Services/bicycleService';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../Interfaces/Product';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  products: Product[] = [];
  featuredBicycles: any[] = [];
  bestsellingBicycles: any[] = [];
  featuredEbooks: Ebook[] = [];
  isLoading: boolean = false;
  currentSlide: number = 0;

  slides: any[] = [
    {
      title: 'Xe Đạp Mountain Chất Lượng Cao',
      subtitle: 'Khám phá những con đường mới với xe đạp mountain hiện đại',
      image: 'images/DTZ2000.jpg',
      buttonText: 'Xem Ngay',
      link: '/products?type=mountain',
    },
    {
      title: 'Xe Đạp Road - Tốc Độ & Hiệu Năng',
      subtitle: 'Những chiếc xe đạp road nhẹ và nhanh nhất',
      image: 'images/hyperrider3.png',
      buttonText: 'Khám Phá',
      link: '/products?type=road',
    },
    {
      title: 'Xe Đạp Điện - Công Nghệ Tương Lai',
      subtitle: 'Đi lại tiện lợi với công nghệ điện hiện đại',
      image: 'images/dien1.jpg',
      buttonText: 'Xem Bộ Sưu Tập',
      link: '/products?type=electric',
    },
  ];

  categories = [
    { name: 'Địa hình', icon: '🏔️' },
    { name: 'Đua', icon: '🚴' },
    { name: 'Thành phố(Lai)', icon: '🚲' },
    { name: 'Trẻ em', icon: '👶' },
    { name: 'Điện', icon: '⚡' },
  ];

  features = [
    {
      icon: '✓',
      title: 'Chính Hãng 100%',
      description: 'Sản phẩm chính hãng từ nhà sản xuất uy tín',
    },
    { icon: '🚚', title: 'Giao Hàng Nhanh', description: 'Giao hàng trong 24-48 giờ tại TP HCM' },
    {
      icon: '🔧',
      title: 'Bảo Hành Chu Đáo',
      description: 'Bảo hành 12-24 tháng, sửa chữa miễn phí',
    },
    {
      icon: '💳',
      title: 'Thanh Toán An Toàn',
      description: 'Nhiều phương thức thanh toán an toàn',
    },
  ];

  testimonials = [
    {
      name: 'Trần Minh Hoàn',
      role: 'Vận Động Viên',
      image: 'https://via.placeholder.com/100x100?text=Avatar1',
      comment:
        'Mua xe đạp ở đây chất lượng tốt, giá rẻ hơn nhiều so với nơi khác, nhân viên tư vấn rất tận tâm!',
    },
    {
      name: 'Lê Thị Hương',
      role: 'Yêu Thích Đạp Xe',
      image: 'https://via.placeholder.com/100x100?text=Avatar2',
      comment:
        'Chiếc xe hoạt động rất mượt mà, thoải mái khi sử dụng hàng ngày. Sẽ quay lại mua lần tới!',
    },
    {
      name: 'Nguyễn Văn Tuấn',
      role: 'Sinh Viên',
      image: 'https://via.placeholder.com/100x100?text=Avatar3',
      comment: 'Giá hợp lý, giao hàng nhanh, hỗ trợ sau bán hàng rất tốt. Tất cả ý tôi!',
    },
  ];
  allProducts: any;

  constructor(private router: Router) {}
  filterByCategory(name: string): void {
    this.router.navigate(['/products'], { queryParams: { type: name } });
  }

  // ngOnInit(): void {
  //   this.loadFeaturedProducts(); // Gom logic vào hàm này
  //   this.loadBestsellingBicycles();
  //   this.loadFeaturedEbooks();
  //   this.startSlideshow();
  // }

  // loadFeaturedProducts(): void {
  //   console.log('Đang tải sản phẩm nổi bật...');
  //   this.bicycleService.getFeaturedBicycles().subscribe({
  //     next: (response: any) => {
  //       // Kiểm tra nếu response có chứa field data (cấu trúc ApiResponse)
  //       // this.products = response.data ? response.data : response;
  //       console.log('Danh sách sản phẩm đã nạp:', response);
  //       if (response && response.data) {
  //         this.products = response.data;
  //         console.log('Sản phẩm nổi bật đã nạp:', this.products);
  //       } else if (Array.isArray(response)) {
  //         this.products = response;
  //         console.log('Sản phẩm nổi bật đã nạp (dạng mảng):', this.products);
  //       } else {
  //         console.error('Cấu trúc dữ liệu không hợp lệ:', response);
  //       }
  //     },
  //     error: (error: any) => {
  //       console.error('Lỗi khi tải sản phẩm nổi bật:', error);
  //       console.error('Chi tiết lỗi:', error.message || error);
  //       console.error('Status code lỗi:', error.status || 'Không có status code');
  //       if (error.status === 0) {
  //         console.error(
  //           'Lỗi kết nối: Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng hoặc server có đang chạy không.',
  //         );
  //       }
  //     },
  //     complete: () => console.log('Hoàn thành việc tải sản phẩm nổi bật.'),
  //   });
  // }
  // loadBestsellingBicycles(): void {
  //   this.bicycleService.getAllBicycles({}).subscribe({
  //     next: (response: any) => {
  //       this.bestsellingBicycles = Array.isArray(response) ? response : response.data?.data || [];
  //       this.isLoading = false;
  //     },
  //     error: (error) => {
  //       console.error('Error loading bestselling bicycles:', error);
  //       this.isLoading = false;
  //     },
  //   });
  // }

  // loadFeaturedEbooks(): void {
  //   this.ebookService.getAllEbooks().subscribe({
  //     next: (response: any) => {
  //       this.featuredEbooks = Array.isArray(response) ? response : response.data?.data || [];
  //     },
  //     error: (error) => console.error('Error loading ebooks:', error),
  //   });
  // }

  // startSlideshow(): void {
  //   setInterval(() => {
  //     this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  //   }, 5000);
  // }

  // goToSlide(index: number): void {
  //   this.currentSlide = index;
  // }

  // nextSlide(): void {
  //   this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  // }

  // prevSlide(): void {
  //   this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  // }

  // navigateToCategory(link: string): void {
  //   this.router.navigateByUrl(link);
  // }

  // viewProductDetails(productId: string): void {
  //   this.router.navigate(['/product', productId]);
  // }
  // addToCart(product: Product): void {
  //   this.router.navigate(['/product', product.id]); // Điều hướng đến trang chi tiết sản phẩm
  // }
}