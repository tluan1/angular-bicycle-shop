import { Injectable, PLATFORM_ID, Inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../Interfaces/User';

import { ApiResponse } from '../Interfaces/api-response';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private users = [
    { username: 'admin', password: 'admin123', role: 'admin' },
    { username: 'user1', password: '123', role: 'user' },
    { username: 'user2', password: '123', role: 'user' },
  ];
  [x: string]: any;
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());

  constructor() {}

  // Kiểm tra xem có token trong localStorage không
  private hasToken(): boolean {
    return !!localStorage.getItem('userToken');
  }

  // Lấy trạng thái đăng nhập dưới dạng Observable
  isLoggedIn(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

  // Xử lý Đăng nhập (Giả lập tương tự mockProducts)
  login(username: string, password: string){
    const user = this.users.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem('userRole', user.role);
      return user;
    }
    return null;
  }
  // Xử lý Đăng xuất
  logout(): void {
    localStorage.removeItem('userRole');
    this.loggedIn.next(false);
  }

  // Lấy thông tin người dùng hiện tại
  getCurrentUser() {
    return { name: 'Người dùng', role: 'Customer' };
  }
}