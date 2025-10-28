const Book = require('../models/book.js');

// ✅ Add a new book
const addBook = async (req, res) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;

    if (!title || !author || !genre || !price) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    const newBook = new Book({
      title,
      author,
      genre,
      price,
      stock,
      publishedYear
    });

    await newBook.save();
    res.status(201).json({ message: 'Book added successfully', book: newBook });
  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({ message: 'Server error while adding book' });
  }
};

// ✅ Get all books
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ message: 'Server error while fetching books' });
  }
};

// ✅ Update a book by ID
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.status(200).json({ message: 'Book updated successfully', book: updatedBook });
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({ message: 'Server error while updating book' });
  }
};

// ✅ Delete a book by ID
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ message: 'Server error while deleting book' });
  }
};

module.exports = { addBook, getAllBooks, updateBook, deleteBook };