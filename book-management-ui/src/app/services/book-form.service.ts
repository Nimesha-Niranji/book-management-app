import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookFormService {
  private selectedBookSubject = new BehaviorSubject<Book | null>(null);
  selectedBook$ = this.selectedBookSubject.asObservable();
  
  private bookListRefreshSubject = new BehaviorSubject<boolean>(false);
  bookListRefresh$ = this.bookListRefreshSubject.asObservable();

  setSelectedBook(book: Book | null) {
    this.selectedBookSubject.next(book);
  }

  getSelectedBook() {
    return this.selectedBookSubject.value;
  }

  clearSelectedBook() {
    this.selectedBookSubject.next(null);
  }

  refreshBookList() {
    this.bookListRefreshSubject.next(true);
  }
}
