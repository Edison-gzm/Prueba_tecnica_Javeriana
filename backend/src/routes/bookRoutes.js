const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// Endpoint para listar todos los libros
router.get('/', bookController.getBooks);

// Endpoint para consultar disponibilidad por ISBN (Req 5)
router.get('/:isbn/availability', bookController.getBookAvailability);

module.exports = router;