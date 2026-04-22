import { Component, OnInit } from '@angular/core';
import { AuthService } from '../Services/authService';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { LoginRequest, RegisterRequest } from '../Interfaces/User';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  loginData: LoginRequest = {
    username: '',
    password: '',
    email: ''
  };

  errorMessage: string = '';

  constructor(
    private authService: AuthService, // Tiêm service đã tạo
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Kiểm tra nếu đã đăng nhập thì cho về trang chủ luôn
    this.authService.isLoggedIn().subscribe((isLogged) => {
      if (isLogged) {
        this.router.navigate(['/']);
      }
    });
  }

  // Hàm xử lý khi người dùng nhấn nút Đăng nhập
  onLogin(): void {
    const { username, password } = this.loginData;
    const user = this.authService.login(username, password);
    if (user) {
      this.router.navigate(['/']);
    } else {
      this.errorMessage = 'Tên đăng nhập hoặc mật khẩu không đúng!';
    }
  }
}