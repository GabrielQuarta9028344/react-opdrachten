import { useState } from 'react'
import Book from './Book.jsx'
import BookCounter from './BookCounter.jsx'

function BookList() {
  const [books] = useState([
    {
      id: 1,
      title: "Harry Potter en de Steen der Wijzen",
      author: 'J.K. Rowling',
      image: '/images/book-1.png',
    },
    {
      id: 2,
      title: 'Fantasia VI',
      author: 'Geronimo Stilton',
      image: '/images/book-2.png',
    },
    {
      id: 3,
      title: 'The Hunger Games',
      author: 'Suzanne Collins',
      image: '/images/book-3.png',
    },
  ])

  return (
    <section className="book-list" aria-labelledby="book-list-title">
      <BookCounter count={books.length} />
      <h2 className="section-title" id="book-list-title">
        De populairste boeken
      </h2>
      <div className="book-grid">
        {books.map((book) => (
          <Book
            key={book.id}
            title={book.title}
            author={book.author}
            image={book.image}
          />
        ))}
      </div>
    </section>
  )
}

export default BookList