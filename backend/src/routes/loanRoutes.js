const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
// apis 
router.post('/', loanController.registerLoan); 
router.put('/:id/return', loanController.processReturn); 
router.get('/overdue', loanController.listOverdueLoans); 
router.get('/', loanController.listAllLoans);

module.exports = router;