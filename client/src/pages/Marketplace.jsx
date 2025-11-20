import { useEffect, useState } from 'react';
import BookCard from '../components/BookCard.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { useBooks } from '../context/BookContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

const Marketplace = () => {
  const { books, loading, error, fetchBooks } = useBooks();
  useDocumentTitle('Marketplace');
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const filtered = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genre === 'All' || book.genre === genre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container py-4">
      <div className="row gy-3 align-items-end mb-4">
        <div className="col-md-6">
          <label className="form-label">Search by title or author</label>
          <input
            className="form-control"
            placeholder="Enter book title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label className="form-label">Genre</label>
          <select className="form-select" value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option>All</option>
            <option>Fiction</option>
            <option>Non-Fiction</option>
            <option>Academic</option>
            <option>Biography</option>
          </select>
        </div>
        <div className="col-md-3 text-md-end">
          <p className="mb-1 text-muted small">Total listings</p>
          <h4 className="mb-0">{filtered.length}</h4>
        </div>
      </div>
      {loading && <LoadingState message="Fetching latest books..." />}
      {error && <p className="text-danger">{error}</p>}
      {!loading && filtered.length === 0 && (
        <div className="alert alert-info">No books matched your filters.</div>
      )}
      <div className="row g-4">
        {filtered.map((book) => (
          <div className="col-md-4" key={book._id}>
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;

