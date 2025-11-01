import { Component } from '@angular/core';
import { ApiService } from './api.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [FormsModule,CommonModule,HttpClientModule],
})
export class AppComponent {
  title = '';
  query = '';
  file: File | null = null;
  results: any[] = [];

  constructor(private api: ApiService) {}

  onFileSelected(event: any) {
    this.file = event.target.files[0];
  }

  uploadFile() {
    if (!this.file) return alert('Select a file first');
    this.api.uploadDocument(this.file, this.title || this.file.name)
      .subscribe({
        next: res => alert(`Uploaded: ${res.title}`),
        error: err => console.error(err)
      });
  }

  search() {
    if (!this.query) return;
    this.api.searchDocuments(this.query).subscribe({
      next: res => this.results = res,
      error: err => console.error(err)
    });
  }

  recommend(docId: number) {
    this.api.recommendDocuments(docId).subscribe({
      next: res => this.results = res,
      error: err => console.error(err)
    });
  }
}
