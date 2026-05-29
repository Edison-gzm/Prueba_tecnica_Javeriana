import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:4000/api', // Apunta directamente al contenedor Express expuesto
});

export const bookAPI = {
  getAll: () => API.get('/books'),
  checkAvailability: (isbn) => API.get(`/books/${isbn}/availability`),
};

export const loanAPI = {
  getAll: () => API.get('/loans'),
  getOverdue: () => API.get('/loans/overdue'),
  create: (loanData) => API.post('/loans', loanData),
  returnBook: (id) => API.put(`/loans/${id}/return`),
};