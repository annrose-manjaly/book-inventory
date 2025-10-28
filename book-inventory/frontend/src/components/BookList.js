import React from 'react';
import { Table, TableHead, TableBody, TableRow, TableCell, Paper, IconButton, Typography, Box } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function BookList({ books, onEdit, onDelete }) {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>Books</Typography>
      {books.length === 0 ? (
        <Box sx={{ p: 2 }}>No books available.</Box>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Author</TableCell>
              <TableCell>Genre</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Published</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {books.map(b => (
              <TableRow key={b._id}>
                <TableCell>{b.title}</TableCell>
                <TableCell>{b.author}</TableCell>
                <TableCell>{b.genre}</TableCell>
                <TableCell>{b.price}</TableCell>
                <TableCell>{b.stock}</TableCell>
                <TableCell>{b.publishedYear || '-'}</TableCell>
                <TableCell>
                  <IconButton size="small" onClick={() => onEdit(b)} title="Edit"><EditIcon/></IconButton>
                  <IconButton size="small" onClick={() => onDelete(b)} title="Delete"><DeleteIcon/></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  );
}