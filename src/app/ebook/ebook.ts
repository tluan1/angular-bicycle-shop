import { Component, OnInit } from '@angular/core';
import { EbookService } from '../Services/EbookService';
import { Ebook } from '../Interfaces/Ebook';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ebook',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ebook.html',
  styleUrl: './ebook.css',
})

export class EbookComponent implements OnInit {
  ebooks: Ebook[] = [];

  constructor(private ebookService: EbookService) {}

  ngOnInit(): void {
    this.ebookService.getAllEbooks().subscribe((data) => {
      this.ebooks = data;
    });
  }

  downloadEbook(title: string) {
    alert(`Đang chuẩn bị tải tài liệu: ${title}`);
  }
}
