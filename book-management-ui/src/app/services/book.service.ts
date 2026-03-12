import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  // use a relative path so angular's dev server can proxy requests
  // the proxy config (proxy.conf.json) points "/api" to the backend
  apiUrl = '/api/Books';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });
  }

  getBooks(){
    return this.http.get<Book[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  addBook(book: Book){
    return this.http.post<Book>(this.apiUrl, book, { headers: this.getHeaders() });
  }

  updateBook(id: number, book: Book){
    return this.http.put<Book>(`${this.apiUrl}/${id}`, book, { headers: this.getHeaders() });
  }

  deleteBook(id: number){
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}