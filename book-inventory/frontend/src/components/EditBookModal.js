import React, { useState } from 'react';
import API from '../api';
import { Modal, Box, TextField, Button, Grid, Paper, Typography } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%', left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  p: 3
};

export default function EditBookModal({ book, onClose, onUpdated }) {
  const [form, setForm] = useState({
    title: book.title || '',
    author: book.author || '',
    genre: book.genre || '',
    price: book.price || 0,
    stock: book.stock || 0,
    publishedYear: book.publishedYear || ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        author: form.author,
        genre: form.genre,
        price: Number(form.price),
        stock: Number(form.stock),
        publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined
      };
      const res = await API.put(`/books/${book._id}`, payload);
      onUpdated(res.data);
    } catch (err) {
      console.error('Update error', err);
      alert('Error updating book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={true} onClose={onClose}>
      <Paper sx={style}>
        <Typography variant="h6" gutterBottom>Edit Book</Typography>
        <Box component="form" onSubmit={submit}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}><TextField fullWidth required name="title" label="Title" value={form.title} onChange={handleChange}/></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth required name="author" label="Author" value={form.author} onChange={handleChange}/></Grid>
            <Grid item xs={12} md={4}><TextField fullWidth required name="genre" label="Genre" value={form.genre} onChange={handleChange}/></Grid>
            <Grid item xs={12} md={4}><TextField fullWidth required type="number" name="price" label="Price" value={form.price} onChange={handleChange}/></Grid>
            <Grid item xs={12} md={4}><TextField fullWidth type="number" name="stock" label="Stock" value={form.stock} onChange={handleChange}/></Grid>
            <Grid item xs={12} md={4}><TextField fullWidth type="number" name="publishedYear" label="Published Year" value={form.publishedYear} onChange={handleChange}/></Grid>
            <Grid item xs={12}>
              <Button variant="contained" type="submit" disabled={loading} sx={{ mr: 1 }}>Save</Button>
              <Button variant="outlined" onClick={onClose}>Cancel</Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Modal>
  );
}
