import React, { useEffect, useState } from 'react';
import API from './api';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import DeleteConfirm from './components/DeleteConfirm';
import { Container, Typography, Box } from '@mui/material';

function App() {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBook, setDeletingBook] = useState(null);

  const fetchBooks = async () => {
    try {
      const res = await API.get('/books');
      setBooks(res.data);
    } catch (err) {
      console.error('Fetch books error', err);
      alert('Could not fetch books from backend. Make sure backend is running.');
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAdd = (newBook) => setBooks(prev => [newBook, ...prev]);
  const handleUpdate = (updatedBook) => {
    setBooks(prev => prev.map(b => (b._id === updatedBook._id ? updatedBook : b)));
    setEditingBook(null);
  };
  const handleDelete = (id) => {
    setBooks(prev => prev.filter(b => b._id !== id));
    setDeletingBook(null);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Book Inventory
        </Typography>
      </Box>

      <Box sx={{ mb: 4 }}>
        <AddBookForm onAdd={handleAdd} />
      </Box>

      <BookList books={books} onEdit={setEditingBook} onDelete={setDeletingBook} />

      {editingBook && (
        <EditBookModal book={editingBook} onClose={() => setEditingBook(null)} onUpdated={handleUpdate} />
      )}

      {deletingBook && (
        <DeleteConfirm book={deletingBook} onClose={() => setDeletingBook(null)} onDeleted={handleDelete} />
      )}
    </Container>
  );
}

export default App;