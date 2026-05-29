const db = require('../config/db');

// Req 1 y 2: Validar disponibilidad y registrar préstamo
const createLoan = async (bookIsbn, userId, dueDate) => {

  await db.query('BEGIN');
  try {
    // mira si el libro existe y tiene copias 
    const bookCheck = await db.query('SELECT available_copies FROM books WHERE isbn = $1 FOR UPDATE', [bookIsbn]);
    
    if (bookCheck.rows.length === 0) {
      throw new Error('EL_LIBRO_NO_EXISTE');
    }

    const availableCopies = bookCheck.rows[0].available_copies;
    if (availableCopies <= 0) {
      throw new Error('SIN_EJEMPLARES_DISPONIBLES');
    }

    // Restar 1 unidad  del libro que se va a prestar 
    await db.query('UPDATE books SET available_copies = available_copies - 1 WHERE isbn = $1', [bookIsbn]);

    // registrar fecha del prestamo
    const loanQuery = `
      INSERT INTO loans (book_isbn, user_id, loan_date, due_date, status)
      VALUES ($1, $2, CURRENT_DATE, $3, 'ACTIVO')
      RETURNING *
    `;
    const { rows } = await db.query(loanQuery, [bookIsbn, userId, dueDate]);

    await db.query('COMMIT');
    return rows[0];
  } catch (error) {
    await db.query('ROLLBACK');
    throw error;
  }
};

// fecha de devolucion
const returnBook = async (loanId) => {
  await db.query('BEGIN');
  try {
    // Buscar el préstamo que este activo
    const loanCheck = await db.query('SELECT book_isbn, status FROM loans WHERE id = $1 FOR UPDATE', [loanId]);
    
    if (loanCheck.rows.length === 0) {
      throw new Error('PRESTAMO_NO_ENCONTRADO');
    }

    if (loanCheck.rows[0].status === 'DEVUELTO') {
      throw new Error('EL_LIBRO_YA_FUE_DEVUELTO');
    }

    const isbn = loanCheck.rows[0].book_isbn;

    // Actualizar estado del préstamo a DEVUELTO
    await db.query("UPDATE loans SET status = 'DEVUELTO' WHERE id = $1", [loanId]);

    // sumar una unidad a las unidades del libro
    await db.query('UPDATE books SET available_copies = available_copies + 1 WHERE isbn = $1', [isbn]);

    await db.query('COMMIT');
    return { message: 'Libro devuelto exitosamente e inventario actualizado.' };
  } catch (error) {
    await db.query('ROLLBACK');
    throw error;
  }
};

// Listar préstamos vencidos
const getOverdueLoans = async () => {
  const query = `
    SELECT l.id, l.user_id, l.loan_date, l.due_date, l.status, b.title as book_title, b.isbn as book_isbn
    FROM loans l
    JOIN books b ON l.book_isbn = b.isbn
    WHERE l.status = 'ACTIVO' AND l.due_date < CURRENT_DATE
    ORDER BY l.due_date ASC
  `;
  const { rows } = await db.query(query);
  return rows;
};

// Obtener todos los préstamos 
const getAllLoans = async () => {
  const query = `
    SELECT l.id, l.user_id, l.loan_date, l.due_date, l.status, b.title as book_title
    FROM loans l
    JOIN books b ON l.book_isbn = b.isbn
    ORDER BY l.id DESC
  `;
  const { rows } = await db.query(query);
  return rows;
};

module.exports = {
  createLoan,
  returnBook,
  getOverdueLoans,
  getAllLoans
};