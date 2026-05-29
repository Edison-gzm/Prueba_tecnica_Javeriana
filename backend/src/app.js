const express = require('express');
const cors = require('cors');
const bookRoutes = require('./routes/bookRoutes');
const loanRoutes = require('./routes/loanRoutes'); 

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'API corriendo perfectamente' });
});

// 2. Registrar el endpoint base para libros
app.use('/api/books', bookRoutes); 
app.use('/api/loans', loanRoutes);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`📡 Servidor Express escuchando en el puerto ${PORT}`);
});

module.exports = app;