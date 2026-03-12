import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { BookFormService } from '../../services/book-form.service';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-form',
  standalone: true,
  templateUrl: './book-form.html',
  styleUrls: ['./book-form.css'],
  imports: [CommonModule, FormsModule]
})
export class BookFormComponent implements OnInit {
  books: Book[] = [];
  book: Book = { id: 0, title: '', author: '', isbn: '', publicationDate: new Date() };
  isEditMode: boolean = false;

  constructor(
    private bookService: BookService,
    private bookFormService: BookFormService
  ) {}

  ngOnInit() {
    this.loadBooks();
    this.bookFormService.selectedBook$.subscribe(selectedBook => {
      if (selectedBook) {
        this.book = { ...selectedBook };
        this.isEditMode = true;
      }
    });
  }

  loadBooks() {
    this.bookService.getBooks().subscribe({
      next: (data) => {
        this.books = data;
      },
      error: (err) => {
        console.error('Error loading books:', err);
      }
    });
  }

  saveBook() {
    if (!this.book.title || !this.book.author || !this.book.isbn || !this.book.publicationDate) {
      alert('⚠️ Required Fields Missing\n\nPlease fill in all fields (Title, Author, ISBN, and Publication Date) before saving.');
      return;
    }

    if (this.book.id === 0) {
      this.bookService.addBook(this.book).subscribe({
        next: () => {
          alert('✅ Book Added Successfully!\n\nYour new book has been added to the library.');
          this.loadBooks();
          this.resetForm();
          this.bookFormService.refreshBookList();
        },
        error: (err) => {
          console.error('Error adding book:', err);
          alert('❌ Error Adding Book\n\n' + (err.error?.message || err.message || 'An unknown error occurred. Please try again.'));
        }
      });
    } else {
      this.bookService.updateBook(this.book.id, this.book).subscribe({
        next: () => {
          alert('✅ Book Updated Successfully!\n\nYour changes have been saved.');
          this.loadBooks();
          this.resetForm();
          this.bookFormService.refreshBookList();
        },
        error: (err) => {
          console.error('Error updating book:', err);
          alert('❌ Error Updating Book\n\n' + (err.error?.message || err.message || 'An unknown error occurred. Please try again.'));
        }
      });
    }
  }

  resetForm() {
    this.book = { id: 0, title: '', author: '', isbn: '', publicationDate: new Date() };
    this.isEditMode = false;
    this.bookFormService.clearSelectedBook();
  }

  deleteBook(id: number) {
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