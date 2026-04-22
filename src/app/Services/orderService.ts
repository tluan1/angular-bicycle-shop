import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../Interfaces/api-response';
import { CheckoutRequest, Order } from '../Interfaces/Order';
import { get } from 'http';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private http: HttpClient) {}
  getOrdersByStatus(status: string): Observable<ApiResponse<Order[]>> {
    return this.http.get<ApiResponse<Order[]>>(`orders?status=${status}`);
  }

  /**
   * Lấy danh sách Ebook/Đơn hàng.
   * Endpoint sẽ được nối tự động nếu bạn dùng HttpInterceptor.
   */
  getAllOrders(): Observable<ApiResponse<Order[]>> {
    return this.http.get<ApiResponse<Order[]>>('orders');
  }

  /**
   * Lấy chi tiết một đơn hàng
   */
  getOrderById(id: string | number): Observable<ApiResponse<Order>> {
    return this.http.get<ApiResponse<Order>>(`orders/${id}`);
  }

  /**
   * Xử lý đặt hàng/thanh toán
   */
  checkout(data: CheckoutRequest): Observable<ApiResponse<Order>> {
    return this.http.post<ApiResponse<Order>>('orders/checkout', data);
  }

  /**
   * Cập nhật thông tin đơn hàng
   */
  updateOrder(id: string | number, data: Partial<Order>): Observable<ApiResponse<Order>> {
    return this.http.put<ApiResponse<Order>>(`orders/${id}`, data);
  }

  /**
   * Xóa đơn hàng
   */
  deleteOrder(id: string | number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`orders/${id}`);
  }

  getOrderByStatus(status: string): Observable<ApiResponse<Order[]>> {
    return this.http.get<ApiResponse<Order[]>>(`orders?status=${status}`);
  }
}
