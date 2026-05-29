const db = require('../config/db');

const getAllBooks = async () => {
  const query = 'SELECT * FROM books ORDER BY title ASC';
  const { rows } = await db.query(query);
  return rows;
};

const getBookByIsbn = async (isbn) => {
  const query = 'SELECT * FROM books WHERE isbn = $1';
  const { rows } = await db.query(query, [isbn]);
  return rows[0]; // Retorna el libro o undefined si no existe
};

module.exports = {
  getAllBooks,
  getBookByIsbn,
};