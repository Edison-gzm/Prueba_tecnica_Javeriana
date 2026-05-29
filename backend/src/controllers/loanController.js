const loanService = require('../services/loanService');

const registerLoan = async (req, res) => {
  const { book_isbn, user_id, due_date } = req.body;

  if (!book_isbn || !user_id || !due_date) {
    return res.status(400).json({ error: 'Todos los campos (book_isbn, user_id, due_date) son obligatorios.' });
  }

  try {
    const loan = await loanService.createLoan(book_isbn, user_id, due_date);
    res.status(201).json({ message: 'Préstamo registrado con éxito.', loan });
  } catch (error) {
    if (error.message === 'EL_LIBRO_NO_EXISTE') {
      return res.status(444).json({ error: 'El ISBN enviado no corresponde a ningún libro registrado.' });
    }
    if (error.message === 'SIN_EJEMPLARES_DISPONIBLES') {
      return res.status(400).json({ error: 'No es posible realizar el préstamo: El libro no cuenta con ejemplares disponibles.' });
    }
    console.error('Error en registerLoan:', error);
    res.status(500).json({ error: 'Error interno al procesar el préstamo.' });
  }
};

const processReturn = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await loanService.returnBook(id);
    res.json(result);
  } catch (error) {
    if (error.message === 'PRESTAMO_NO_ENCONTRADO') {
      return res.status(404).json({ error: 'El ID de préstamo especificado no existe.' });
    }
    if (error.message === 'EL_LIBRO_YA_FUE_DEVUELTO') {
      return res.status(400).json({ error: 'Este préstamo ya se encuentra cerrado (libro ya devuelto).' });
    }
    console.error('Error en processReturn:', error);
    res.status(500).json({ error: 'Error interno al procesar la devolución.' });
  }
};

const listOverdueLoans = async (req, res) => {
  try {
    const overdue = await loanService.getOverdueLoans();
    res.json(overdue);
  } catch (error) {
    console.error('Error en listOverdueLoans:', error);
    res.status(500).json({ error: 'Error interno al listar los préstamos vencidos.' });
  }
};

const listAllLoans = async (req, res) => {
  try {
    const loans = await loanService.getAllLoans();
    res.json(loans);
  } catch (error) {
    console.error('Error en listAllLoans:', error);
    res.status(500).json({ error: 'Error interno al listar préstamos.' });
  }
};

module.exports = {
  registerLoan,
  processReturn,
  listOverdueLoans,
  listAllLoans
};