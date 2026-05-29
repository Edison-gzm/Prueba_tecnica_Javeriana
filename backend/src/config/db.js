const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'postgres',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'biblioteca_javeriana',
  user: process.env.DB_USER || 'edison',
  password: process.env.DB_PASSWORD || 'sg2024',
});

// Verificar conexión inicial
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Error conectando a PostgreSQL:', err.stack);
  } else {
    console.log('🚀 Conexión exitosa a PostgreSQL establecida correctamente.');
  }
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};