import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiResponse } from '../Interfaces/api-response';
import { Cart, CartItem, CartRequest} from '../Interfaces/Cart';
import { Bicycle } from '../Interfaces/Bicycle';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  // Luồng dữ liệu để các Component (Header, CartPage) cập nhật số lượng ngay lập tức
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$ = this.cartSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.loadCart(); // Tải dữ liệu từ bộ nhớ trình duyệt khi khởi tạo
  }

  // 1. Thêm sản phẩm vào giỏ hàng
  addToCart(bicycle: Bicycle, quantity: number = 1): void {
    const items = [...this.cartSubject.value];
    const existingItem = items.find((item) => item.id === bicycle.id);

    if (existingItem) {
      existingItem.quantity += quantity; // Nếu có rồi thì tăng số lượng
    } else {
      items.push({
        id: bicycle.id,
        bicycle: bicycle,
        quantity: quantity,
        addedAt: new Date(),
      });
    }

    this.updateCart(items);
  }

  // 2. Cập nhật số lượng của một sản phẩm
  updateQuantity(bicycleId: string, quantity: number): void {
    const items = [...this.cartSubject.value];
    const item = items.find((i) => i.id === bicycleId);

    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(bicycleId);
      } else {
        item.quantity = quantity;
        this.updateCart(items);
      }
    }
  }

  // 3. Xóa sản phẩm khỏi giỏ hàng
  removeFromCart(bicycleId: string): void {
    const items = this.cartSubject.value.filter((item) => item.id !== bicycleId);
    this.updateCart(items);
  }

  // 4. Tính tổng tiền
  getTotalPrice(): number {
    return this.cartSubject.value.reduce(
      (total, item) => total + item.bicycle.price * item.quantity,
      0,
    );
  }

  // 5. Tính tổng số lượng món đồ (hiển thị trên Badge của Header)
  getTotalItems(): number {
    return this.cartSubject.value.reduce((total, item) => total + item.quantity, 0);
  }

  // 6. Xóa sạch giỏ hàng
  clearCart(): void {
    this.updateCart([]);
  }

  // --- HÀM HỖ TRỢ LƯU TRỮ (LOCAL STORAGE) ---

  private updateCart(items: CartItem[]): void {
    this.cartSubject.next(items);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('cart', JSON.stringify(items)); // Lưu vào trình duyệt
    }
  }

  private loadCart(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        try {
          this.cartSubject.next(JSON.parse(savedCart));
        } catch (error) {
          console.error('Lỗi dữ liệu giỏ hàng:', error);
          this.cartSubject.next([]);
        }
      }
    }
  }
}
