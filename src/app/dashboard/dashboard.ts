import { Component, OnInit } from '@angular/core';
import { Bicycle, BicycleType } from '../Interfaces/Bicycle';
import { Ebook } from '../Interfaces/Ebook';
import { BicycleService } from '../Services/bicycleService';
import { EbookService } from '../Services/EbookService';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule,],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  // Danh sách dữ liệu từ các nguồn khác nhau
  bicycles: Bicycle[] = [];
  ebooks: Ebook[] = [];
  orders: any[] = [
    { id: 'ORD001', customer: 'Nguyễn Văn A', total: 1500000, status: 'Hoàn thành' },
    { id: 'ORD002', customer: 'Trần Thị B', total: 2000000, status: 'Đang xử lý' },
  ];
  customers: any[] = [
    {
      id: 'CUS001',
      name: 'Lê Văn C',
      email: 'vanc@gmail.com',
      phone: '0901234567',
      address: 'Hà Nội',
    },
  ];
  employees: any[] = [
    { id: 'EMP001', name: 'Nguyễn Quản Lý', position: 'Admin', status: 'Đang làm việc' },
  ];
  roles: any[] = [
    { id: 'R01', name: 'Admin', description: 'Toàn quyền hệ thống' },
    { id: 'R02', name: 'Staff', description: 'Quản lý đơn hàng' },
  ];

  // Trạng thái điều khiển giao diện
  activeTab: string = 'bicycles';
  showForm: boolean = false;
  isEditing: boolean = false;
  currentType: string = '';

  // Đối tượng dữ liệu đang xử lý trên Form
  currentData: any = {};

  constructor(
    private bicycleService: BicycleService,
    private ebookService: EbookService,
  ) {}

  ngOnInit(): void {
    this.bicycleService.getAllBicycles().subscribe((data) => (this.bicycles = data));
    this.ebookService.getAllEbooks().subscribe((data) => (this.ebooks = data));
  }

  loadInitialData() {
    this.bicycleService.getAllBicycles().subscribe((data) => (this.bicycles = data));
    this.ebookService.getAllEbooks().subscribe((data) => (this.ebooks = data));
  }

  switchTab(tab: string) {
    this.activeTab = tab;
    this.showForm = false;
  }

  // Mở Form xử lý
  openForm(type: string, item?: any) {
    this.currentType = type;
    this.isEditing = !!item;
    this.showForm = true;
    this.currentData = item
      ? { ...item }
      : { id: type.slice(0, 3).toUpperCase() + Date.now().toString().slice(-4) };

    // Sử dụng Spread operator để tránh tham chiếu trực tiếp khi chưa lưu
  }

  private getNewItemTemplate(type: string) {
    const id = type.toUpperCase().slice(0, 3) + Math.floor(Math.random() * 1000);
    switch (type) {
      case 'bicycles':
        return { id, name: '', price: 0, type: 'Địa hình', image: '' };
      case 'ebooks':
        return { id, title: '', author: '', category: '', thumbnail: '' };
      case 'orders':
        return { id, customer: '', total: 0, status: 'Đang xử lý' };
      case 'customers':
        return { id, name: '', email: '', phone: '', address: '' };
      case 'employees':
        return { id, name: '', position: '', status: 'Đang làm việc' };
      case 'roles':
        return { id, name: '', description: '' };
      default:
        return { id };
    }
  }

  saveData() {
    const list = this.getListByType(this.currentType);
    if (this.isEditing) {
      const idx = list.findIndex((x: any) => x.id === this.currentData.id);
      if (idx !== -1) list[idx] = this.currentData;
    } else {
      list.push(this.currentData);
    }
    this.showForm = false;
  }

  deleteItem(type: string, id: string) {
    if (confirm('Xác nhận xóa mục này?')) {
      const list = this.getListByType(type);
      const index = list.findIndex((x: any) => x.id === id);
      if (index !== -1) list.splice(index, 1);
    }
  }

  getListByType(type: string): any[] {
    const map: any = {
      bicycles: this.bicycles,
      ebooks: this.ebooks,
      orders: this.orders,
      customers: this.customers,
      employees: this.employees,
      roles: this.roles,
    };
    return map[type] || [];
  }
  onFileSelected(event: any) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      // Gán dữ liệu Base64 của ảnh vào trường tương ứng
      if (this.activeTab === 'bicycles') {
        this.currentData.image = e.target.result;
      } else if (this.activeTab === 'ebooks') {
        this.currentData.thumbnail = e.target.result;
      }
    };
    reader.readAsDataURL(file);
  }
}
}
