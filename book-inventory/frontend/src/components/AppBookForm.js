import React, { useState } from 'react';
import API from '../api';
import { TextField, Button, Box, Grid, Paper, Typography } from '@mui/material';

const initial = { title: '', author: '', genre: '', price: '', stock: 0, publishedYear: '' };

export default function AddBookForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        author: form.author,
        genre: form.genre,
        price: Number(form.price),
        stock: Number(form.stock || 0),
        publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined
      };
      const res = await API.post('/books', payload);
      onAdd(res.data);
      setForm(initial);
    } catch (err) {
      console.error('Add book error', err);
      alert('Error adding book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>Add a new book</Typography>
      <Box component="form" onSubmit={submit}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField required fullWidth label="Title" name="title" value={form.title} onChange={handleChange}/>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField required fullWidth label="Author" name="author" value={form.author} onChange={handleChange}/>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField required fullWidth label="Genre" name="genre" value={form.genre} onChange={handleChange}/>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField required fullWidth label="Price" type="number" name="price" value={form.price} onChange={handleChange}/>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth label="Stock" type="number" name="stock" value={form.stock} onChange={handleChange}/>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth label="Published Year" type="number" name="publishedYear" value={form.publishedYear} onChange={handleChange}/>
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" type="submit" disabled={loading}>Add Book</Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}