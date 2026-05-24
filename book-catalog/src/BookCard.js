import React, { useState, useEffect } from 'react';
import './BookCard.css';

function BookCard({ book }) {
  const [coverBlobUrl, setCoverBlobUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const isbn = book.isbn;
    
    
    const coverUrls = [
      `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`,
      `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg`
    ];
    
    let currentIndex = 0;
    
    const tryLoadCover = () => {
      if (currentIndex >= coverUrls.length) {
        setLoading(false);
        return;
      }
      
      const url = coverUrls[currentIndex];
      
      
      fetch(url)
        .then(response => {
          if (!response.ok) throw new Error('Not found');
          return response.blob();
        })
        .then(blob => {
          const blobUrl = URL.createObjectURL(blob);
          setCoverBlobUrl(blobUrl);
          setLoading(false);
        })
        .catch(() => {
          currentIndex++;
          tryLoadCover();
        });
    };
    
    tryLoadCover();
  }, [book.isbn]);

  return (
    <div className="book-card">
      <div className="book-cover">
        {loading && <div className="placeholder">📖</div>}
        {!loading && coverBlobUrl && (
          <img src={coverBlobUrl} alt={book.title} />
        )}
        {!loading && !coverBlobUrl && (
          <div className="placeholder">📚</div>
        )}
      </div>
      <div className="book-title">{book.title}</div>
      <div className="book-authors">{book.authors.join(', ')}</div>
    </div>
  );
}

export default BookCard;