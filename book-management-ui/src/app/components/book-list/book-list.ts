import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { BookFormService } from '../../services/book-form.service';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-list',
  standalone: true,
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css'],
  imports: [CommonModule, FormsModule]
})
export class BookListComponent implements OnInit {

  books: Book[] = [];
  searchTerm: string = '';
  fromDate?: string;
  toDate?: string;

  get displayedBooks(): Book[] {
    const term = this.searchTerm.trim().toLowerCase();
    return this.books.filter(b => {
      // text filter
      const matchesText = !term ||
        b.title.toLowerCase().includes(term) ||
        b.author.toLowerCase().includes(term);

      // date filter
      let matchesDate = true;
      const pub = new Date(b.publicationDate);
      if (this.fromDate) {
        const from = new Date(this.fromDate);
        if (pub < from) {
          matchesDate = false;
        }
      }
      if (this.toDate) {
        const to = new Date(this.toDate);
        if (pub > to) {
          matchesDate = false;
        }
      }
      return matchesText && matchesDate;
    });
  }

  constructor(
    private bookService: BookService,
    private bookFormService: BookFormService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(){
    this.loadBooks();
    
    // Listen for refresh events from the form component
    this.bookFormService.bookListRefresh$.subscribe(() => {
      this.loadBooks();
    });
  }

  loadBooks(){
    this.bookService.getBooks().subscribe({
      next: (data) => {
        console.log('Books loaded:', data);
        this.books = data;
        this.cd.markForCheck();
      },
      error: (err) => {
        console.error('Error loading books:', err);
        alert('❌ Error Loading Books\n\n' + (err.error?.message || err.message || 'Unable to load your book library. Please check your connection and try again.'));
      }
    });
  }

  editBook(book: Book) {
    this.bookFormService.setSelectedBook(book);
  }

  deleteBook(id:number){
    if (confirm('🗑️ Delete Book\n\nAre you sure you want to permanently delete this book from your library? This action cannot be undone.')) {
      this.bookService.deleteBook(id).subscribe({
        next: () => {
          alert('✅ Book Deleted Successfully!\n\nThe book has been removed from your library.');
          this.loadBooks();
        },
        error: (err) => {
          console.error('Error deleting book:', err);
          alert('❌ Error Deleting Book\n\n' + (err.error?.message || err.message || 'Unable to delete the book. Please try again.'));
        }
      });
    }
  }
}