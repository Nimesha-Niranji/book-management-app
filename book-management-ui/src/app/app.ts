import { Component, signal } from '@angular/core';
import { BookFormComponent } from './components/book-form/book-form';
import { BookListComponent } from './components/book-list/book-list';

@Component({
  selector: 'app-root',
  imports: [BookFormComponent, BookListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('book-management-ui');
}
