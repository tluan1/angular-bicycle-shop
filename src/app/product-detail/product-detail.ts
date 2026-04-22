import { Component, OnInit } from '@angular/core';
import { Product } from '../Interfaces/Product';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../Services/ProductService';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BicycleService } from '../Services/bicycleService';
import { CartService } from '../Services/cartService';
import { Bicycle } from '../Interfaces/Bicycle';

@Component({
  selector: 'app-product-detail',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  bicycle: Bicycle | undefined;
  quantity: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bicycleService: BicycleService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    // Lấy ID từ URL (ví dụ: /product/1)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.bicycleService.getBicycleById(id).subscribe((data) => {
        this.bicycle = data;
      });
    }
  }

  addToCart(): void {
    if (this.bicycle) {
      this.cartService.addToCart(this.bicycle, this.quantity);
      alert(`Đã thêm ${this.quantity} ${this.bicycle.name} vào giỏ hàng!`);
    }
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
