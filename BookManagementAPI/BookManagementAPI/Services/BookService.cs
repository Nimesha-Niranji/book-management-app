using BookManagementAPI.Models;

namespace BookManagementAPI.Services
{
    public class BookService
    {
        private static List<Book> books = new List<Book>()
        {
            new Book { id = 1, title = "Book 1", author = "Author 1", isbn = "123456", publicationDate = DateTime.Now }
        };

        public List<Book> GetAll()
        {
            return books;
        }

        public Book GetById(int id)
        {
            return books.FirstOrDefault(b => b.id == id);
        }

        public void Add(Book book)
        {
            book.id = books.Max(b => b.id) + 1;
            books.Add(book);
        }

        public void Update(int id, Book updatedBook)
        {
            var book = books.FirstOrDefault(b => b.id == id);

            if (book != null)
            {
                book.title = updatedBook.title;
                book.author = updatedBook.author;
                book.isbn = updatedBook.isbn;
                book.publicationDate = updatedBook.publicationDate;
            }
        }

        public void Delete(int id)
        {
            var book = books.FirstOrDefault(b => b.id == id);

            if (book != null)
            {
                books.Remove(book);
            }
        }
    }
}