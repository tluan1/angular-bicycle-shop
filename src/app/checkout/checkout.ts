import { Component, OnInit } from '@angular/core';
import { CartService } from '../Services/cartService';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  orderData = {
    fullName: '',
    phone: '',
    address: '',
    paymentMethod: 'cod',
  };

  cartItems: any[] = [];
  totalPrice: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Lấy thông tin giỏ hàng để hiển thị tóm tắt
    this.cartService.cart$.subscribe((items) => {
      this.cartItems = items;
      this.totalPrice = this.cartService.getTotalPrice(); //
    });

    // Nếu giỏ hàng trống, quay về trang sản phẩm
    if (this.cartItems.length === 0) {
      this.router.navigate(['/products']);
    }
  }

  onPlaceOrder(): void {
    console.log('Thông tin đơn hàng:', this.orderData);
    alert('Chúc mừng! Đơn hàng của bạn đã được tiếp nhận thành công.');

    // Xóa giỏ hàng sau khi đặt hàng thành công
    this.cartService.clearCart();
    this.router.navigate(['/']);
  }
}
