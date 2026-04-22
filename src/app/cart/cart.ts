import { Component, OnInit } from '@angular/core';
import { CartService } from '../Services/cartService';
import { CartItem } from '../Interfaces/Cart';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    // Đăng ký nhận thay đổi từ giỏ hàng để giao diện luôn cập nhật
    this.cartService.cart$.subscribe((items) => {
      this.cartItems = items;
      this.totalPrice = this.cartService.getTotalPrice(); // Lấy tổng tiền đã tính trong service
    });
  }

  // Gọi hàm cập nhật số lượng cục bộ
  updateQuantity(id: string, currentQty: number, delta: number): void {
    const newQty = currentQty + delta;
    this.cartService.updateQuantity(id, newQty);
  }

  // Gọi hàm xóa sản phẩm cục bộ
  removeItem(id: string): void {
    this.cartService.removeFromCart(id);
  }

  // Gọi hàm làm trống giỏ hàng
  clearAll(): void {
    this.cartService.clearCart();
  }
}
