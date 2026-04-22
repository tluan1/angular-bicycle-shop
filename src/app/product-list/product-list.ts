import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { CartService } from '../Services/cartService';
import { BicycleService } from '../Services/bicycleService';
import { Bicycle } from '../Interfaces/Bicycle';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  allProducts: Bicycle[] = []; // Sử dụng interface Bicycle
  filteredProducts: Bicycle[] = []; // Mảng chứa sản phẩm sau khi lọc
  selectedType: string = '';

  constructor(
    private bicycleService: BicycleService,
    private cartService: CartService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.bicycleService.getAllBicycles().subscribe(data =>{
      this.allProducts = data;
      this.route.queryParams.subscribe(params => {
        this.selectedType = params['type'] || '';
        this.applyFilter();
      });
    });
  }

  // Lọc sản phẩm theo loại
  applyFilter() {
    if (this.selectedType) {
      this.filteredProducts = this.allProducts.filter(p => p.type.toLowerCase() === this.selectedType.toLowerCase());
  } else {
    this.filteredProducts = this.allProducts;
  }
  }
  // Tải danh sách xe đạp từ Mock Data trong Service
  // loadBicycles(): void {
  //   this.bicycleService.getAllBicycles().subscribe({
  //     next: (data) => {
  //       this.allProducts = data;
  //     },
  //     error: (err) => console.error('Lỗi tải dữ liệu:', err),
  //   });
  // }

  // Điều hướng tới trang chi tiết bằng ID kiểu string
  viewProductDetail(id: string): void {
    this.router.navigate(['/product', id]);
  }
  addtoCart(bicycle: Bicycle): void {
    this.cartService.addToCart(bicycle);
    alert(`Đã thêm ${bicycle.name} vào giỏ hàng!`);
  }
}