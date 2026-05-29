import React, { useState, useEffect } from 'react';
import { bookAPI, loanAPI } from './services/api';
import Sidebar from './components/Sidebar';
import BookCatalog from './components/BookCatalog';
import LoanForm from './components/LoanForm';
import LoanList from './components/LoanList';

function App() {
  const [activeTab, setActiveTab] = useState(() => {
    const path = window.location.pathname;
    if (path === '/catalogo' || path === '/') return 'books';
    if (path === '/registrar-prestamo') return 'new-loan';
    if (path === '/historial-prestamos') return 'loans';
    if (path === '/prestamos-vencidos') return 'overdue';
    return '404'; // Ruta desconocida externa
  });

  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [overdueLoans, setOverdueLoans] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ book_isbn: '', user_id: '', due_date: '' });
  const [searchIsbn, setSearchIsbn] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  const navigateTo = (tabName, urlPath) => {
    setActiveTab(tabName);
    window.history.pushState({}, '', urlPath);
    setSearchResult(null);
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/registrar-prestamo') setActiveTab('new-loan');
      else if (path === '/historial-prestamos') setActiveTab('loans');
      else if (path === '/prestamos-vencidos') setActiveTab('overdue');
      else if (path === '/catalogo' || path === '/') setActiveTab('books');
      else setActiveTab('404');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const booksRes = await bookAPI.getAll();
      const loansRes = await loanAPI.getAll();
      const overdueRes = await loanAPI.getOverdue();
      setBooks(booksRes.data);
      setLoans(loansRes.data);
      setOverdueLoans(overdueRes.data);
    } catch (err) {
      console.error("Error cargando datos de la API", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    if (window.location.pathname === '/') {
      window.history.replaceState({}, '', '/catalogo');
    }
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateLoan = async (e) => {
    e.preventDefault();
    try {
      const res = await loanAPI.create({
        book_isbn: parseInt(formData.book_isbn),
        user_id: formData.user_id,
        due_date: formData.due_date
      });
      setMessage({ text: res.data.message, type: 'success' });
      setFormData({ book_isbn: '', user_id: '', due_date: '' });
      loadData();
    } catch (err) {
      setMessage({ text: err.response?.data?.error || 'Error al procesar préstamo', type: 'error' });
    }
  };

  const handleReturn = async (id) => {
    try {
      const res = await loanAPI.returnBook(id);
      setMessage({ text: res.data.message, type: 'success' });
      loadData();
    } catch (err) {
      setMessage({ text: err.response?.data?.error || 'Error en devolución', type: 'error' });
    }
  };

  const handleSearchAvailability = async (e) => {
    e.preventDefault();
    if (!searchIsbn) return;
    try {
      const res = await bookAPI.checkAvailability(searchIsbn);
      setSearchResult(res.data);
    } catch (err) {
      setSearchResult({ error: err.response?.data?.error || 'No encontrado' });
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f4f6f9', margin: 0 }}>
      
      {/* SIDEBAR */}
      <Sidebar activeTab={activeTab} navigateTo={navigateTo} overdueCount={overdueLoans.length} />

      {/* CONTENIDO PRINCIPAL */}
      <div style={{ flex: 1, padding: '40px' }}>
        
        {message.text && activeTab !== '404' && (
          <div style={{ padding: '15px', marginBottom: '25px', borderRadius: '6px', backgroundColor: message.type === 'success' ? '#D4EDDA' : '#F8D7DA', color: message.type === 'success' ? '#155724' : '#721C24', border: `1px solid ${message.type === 'success' ? '#C3E6CB' : '#F5C6CB'}`, fontWeight: '500' }}>
            {message.text}
            <button onClick={() => setMessage({ text: '', type: '' })} style={{ float: 'right', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>X</button>
          </div>
        )}

        {activeTab === 'books' && (
          <BookCatalog books={books} searchIsbn={searchIsbn} setSearchIsbn={setSearchIsbn} searchResult={searchResult} setSearchResult={setSearchResult} handleSearchAvailability={handleSearchAvailability} isLoading={isLoading} />
        )}

        {activeTab === 'new-loan' && (
          <LoanForm books={books} formData={formData} handleInputChange={handleInputChange} handleCreateLoan={handleCreateLoan} />
        )}

        {activeTab === 'loans' && (
          <LoanList loans={loans} handleReturn={handleReturn} isOverdueView={false} isLoading={isLoading} />
        )}

        {activeTab === 'overdue' && (
          <LoanList loans={overdueLoans} handleReturn={handleReturn} isOverdueView={true} isLoading={isLoading} />
        )}

        {activeTab === '404' && (
          <div style={{ textAlign: 'center', padding: '100px 20px' }}>
            <h1 style={{ fontSize: '72px', color: '#002F6C', margin: '0 0 10px 0' }}>404</h1>
            <h2 style={{ color: '#333', marginBottom: '20px' }}>Página No Encontrada</h2>
            <p style={{ color: '#666', marginBottom: '30px' }}>La ruta solicitada no pertenece al Sistema de Gestión de Biblioteca PUJ.</p>
            <button onClick={() => navigateTo('books', '/catalogo')} style={{ padding: '12px 25px', backgroundColor: '#002F6C', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>
              Volver al Catálogo Principal
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;