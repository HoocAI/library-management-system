const Book = require('../models/Book');

// @desc    Add a new book
// @route   POST /books
// @access  Public
const addBook = async (req, res) => {
  try {
    const { isbn } = req.body;
    
    // Check if book with same ISBN exists
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(400).json({ message: 'Book with this ISBN already exists' });
    }

    const newBook = new Book(req.body);
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: 'Validation Error', details: messages });
    }
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get all book records
// @route   GET /books
// @access  Public
const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Search book by title or author
// @route   GET /books/search?title=xyz&author=abc
// @access  Public
const searchBooks = async (req, res) => {
  try {
    const { title, author } = req.query;
    let query = {};

    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (author) {
      query.author = { $regex: author, $options: 'i' };
    }

    const books = await Book.find(query);
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get book by ID
// @route   GET /books/:id
// @access  Public
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(200).json(book);
  } catch (error) {
    if (error.kind === 'ObjectId') {
       return res.status(404).json({ message: 'Book not found' });
    }
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update book details
// @route   PUT /books/:id
// @access  Public
const updateBook = async (req, res) => {
  try {
    const { totalCopies } = req.body;
    
    // Check if we are updating totalCopies to make sure availableCopies logic remains somewhat consistent
    // In a real app we would calculate availableCopies based on checked out books
    const book = await Book.findById(req.params.id);
    if (!book) {
       return res.status(404).json({ message: 'Book not found' });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    res.status(200).json(updatedBook);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: 'Validation Error', details: messages });
    }
    if (error.kind === 'ObjectId') {
       return res.status(404).json({ message: 'Book not found' });
    }
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Delete book record
// @route   DELETE /books/:id
// @access  Public
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    if (error.kind === 'ObjectId') {
       return res.status(404).json({ message: 'Book not found' });
    }
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBooks
};
