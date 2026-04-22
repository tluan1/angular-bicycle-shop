import { Component } from '@angular/core';
import { AuthService } from '../Services/authService';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginData = { username: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    const user = this.authService.login(this.loginData.username, this.loginData.password);
    
    if (user) {
      if (user.role === 'admin') {
        // Nếu là admin thì vào Dashboard
        this.router.navigate(['/dashboard']);
      } else {
        // Nếu là user1, user2... thì về trang chủ
        this.router.navigate(['/home']);
      }
    } else {
      alert('Sai tài khoản hoặc mật khẩu!');
    }
  }
}
