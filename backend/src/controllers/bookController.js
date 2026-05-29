const bookService = require('../services/bookService');

const getBooks = async (req, res) => {
  try {
    const books = await bookService.getAllBooks();
    res.json(books);
  } catch (error) {
    console.error('Error en getBooks:', error);
    res.status(500).json({ error: 'Error interno del servidor al obtener los libros.' });
  }
};

const getBookAvailability = async (req, res) => {
  try {
    const { isbn } = req.params;
    const book = await bookService.getBookByIsbn(isbn);

    if (!book) {
      return res.status(404).json({ error: 'El libro con el ISBN proporcionado no existe.' });
    }

    // Cumple con Req 5: Consultar disponibilidad
    res.json({
      isbn: book.isbn,
      title: book.title,
      knowledge_area: book.knowledge_area,
      available_copies: book.available_copies,
      is_available: book.available_copies > 0
    });
  } catch (error) {
    console.error('Error en getBookAvailability:', error);
    res.status(500).json({ error: 'Error interno del servidor al consultar la disponibilidad.' });
  }
};

module.exports = {
  getBooks,
  getBookAvailability,
};