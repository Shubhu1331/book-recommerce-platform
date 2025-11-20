import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import apiClient from '../utils/api.js';
import { useAuth } from './AuthContext.jsx';

const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await apiClient.get('/books');
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const getBookById = useCallback((id) => books.find((book) => book._id === id), [books]);

  const createBook = useCallback(async (payload) => {
    const { data } = await apiClient.post('/books', payload);
    setBooks((prev) => [data, ...prev]);
    return data;
  }, []);

  const purchaseBook = useCallback(async (payload) => {
    const { data } = await apiClient.post('/orders', payload);
    const bookId = typeof data.book === 'object' ? data.book._id : data.book;
    setBooks((prev) =>
      prev.map((book) => (book._id === bookId ? { ...book, status: 'sold' } : book))
    );
    return data;
  }, []);

  const value = useMemo(
    () => ({
      books,
      loading,
      error,
      fetchBooks,
      createBook,
      purchaseBook,
      getBookById,
      isAuthenticated
    }),
    [books, loading, error, fetchBooks, createBook, purchaseBook, getBookById, isAuthenticated]
  );

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
};

export const useBooks = () => useContext(BookContext);

