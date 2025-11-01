import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://127.0.0.1:8000'; // Django backend

  constructor(private http: HttpClient) {}

  uploadDocument(file: File, title: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    return this.http.post(`${this.baseUrl}/upload/`, formData);
  }

  searchDocuments(query: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/search/`, { query });
  }

  recommendDocuments(docId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/recommend/${docId}/`);
  }
}
