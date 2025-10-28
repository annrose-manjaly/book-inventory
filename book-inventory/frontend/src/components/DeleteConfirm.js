import React, { useState } from 'react';
import API from '../api';
import { Modal, Paper, Box, Typography, Button } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%', left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  p: 3
};

export default function DeleteConfirm({ book, onClose, onDeleted }) {
  const [loading, setLoading] = useState(false);

  const confirmDelete = async () => {
    setLoading(true);
    try {
      await API.delete(`/books/${book._id}`);
      onDeleted(book._id);
    } catch (err) {
      console.error('Delete error', err);
      alert('Error deleting book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={true} onClose={onClose}>
      <Paper sx={style}>
        <Typography variant="h6">Confirm Deletion</Typography>
        <Typography sx={{ my: 2 }}>Are you sure you want to delete <strong>{book.title}</strong>?</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="contained" color="error" onClick={confirmDelete} disabled={loading}>Delete</Button>
          <Button variant="outlined" onClick={onClose}>Cancel</Button>
        </Box>
      </Paper>
    </Modal>
  );
}