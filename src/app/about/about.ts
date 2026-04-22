import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  coreValues = [
    { icon: '✔️', title: 'Chính Hãng 100%', desc: 'Cam kết chất lượng từ các thương hiệu hàng đầu.' },
    { icon: '🚚', title: 'Giao Hàng Nhanh', desc: 'Hỗ trợ vận chuyển tận nơi an toàn, siêu tốc.' },
    { icon: '🔧', title: 'Bảo Hành Chu Đáo', desc: 'Dịch vụ hậu mãi và sửa chữa chuyên nghiệp.' },
    { icon: '💳', title: 'Thanh Toán An Toàn', desc: 'Nhiều phương thức thanh toán linh hoạt và bảo mật.' }
  ];
}
