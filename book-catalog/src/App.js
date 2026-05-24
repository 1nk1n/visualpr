import React, { useState } from 'react';
import BookCard from './BookCard';
import './App.css';

function App() {
  // Прямой список книг без имитации загрузки
  const [books] = useState([
    { id: 1, title: "Три товарища", isbn: "9785170916346", pageCount: 320, authors: ["Эрих Ремарк"] },
    { id: 2, title: "Мастер и Маргарита", isbn: "9785170916347", pageCount: 480, authors: ["Михаил Булгаков"] },
    { id: 3, title: "Портрет Дориана Грея", isbn: "9780141439570", pageCount: 256, authors: ["Оскар Уайльд"] },
    { id: 4, title: "На Западном фронте без перемен", isbn: "9780812973864", pageCount: 304, authors: ["Эрих Ремарк"] },
    { id: 5, title: "Триумфальная арка", isbn: "9785170916354", pageCount: 544, authors: ["Эрих Ремарк"] },
    { id: 6, title: "Отцы и дети", isbn: "9780141441245", pageCount: 288, authors: ["Иван Тургенев"] },
    { id: 7, title: "Маленькие женщины", isbn: "9780147514011", pageCount: 448, authors: ["Луиза Мэй Олкотт"] },
    { id: 8, title: "Грозовой перевал", isbn: "9780141439556", pageCount: 416, authors: ["Эмили Бронте"] },
    { id: 9, title: "Преступление и наказание", isbn: "9780143107637", pageCount: 544, authors: ["Фёдор Достоевский"] },
    { id: 10, title: "Анна Каренина", isbn: "9780143035008", pageCount: 864, authors: ["Лев Толстой"] }
  ]);

  return (
    <div className="app">
      <h1>Book Catalog</h1>
      <div className="books-grid">
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default App;