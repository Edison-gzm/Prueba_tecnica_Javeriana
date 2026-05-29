import React from 'react';

function LoanForm({ books, formData, handleInputChange, handleCreateLoan }) {
  // Obtener la fecha de hoy en formato YYYY-MM-DD para bloquear el calendario en fechas pasadas
  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div style={{ maxWidth: '600px', backgroundColor: '#fff', padding: '35px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
      <h1 style={{ color: '#333', marginTop: 0, marginBottom: '25px', fontSize: '28px' }}>Registrar Nuevo Préstamo</h1>
      <form onSubmit={handleCreateLoan} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>Libro por ISBN</label>
          <select name="book_isbn" value={formData.book_isbn} onChange={handleInputChange} style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #ccc', backgroundColor: '#fff' }} required>
            <option value="">-- Seleccione un libro --</option>
            {books.map(b => (
              <option key={b.isbn} value={b.isbn}>{b.title} (ISBN: {b.isbn} - Libres: {b.available_copies})</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>Identificación del Usuario (Solo Números)</label>
          <input 
            type="text" 
            name="user_id" 
            pattern="[0-9]+" 
            title="La identificación debe contener únicamente números."
            placeholder="Ej: 100123456" 
            value={formData.user_id} 
            onChange={handleInputChange} 
            style={{ width: '96%', padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} 
            required 
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>Fecha de Vencimiento</label>
          <input 
            type="date" 
            name="due_date" 
            min={todayStr} 
            value={formData.due_date} 
            onChange={handleInputChange} 
            style={{ width: '96%', padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} 
            required 
          />
        </div>
        <button type="submit" style={{ padding: '14px', backgroundColor: '#002F6C', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
          Completar Registro de Préstamo
        </button>
      </form>
    </div>
  );
}

export default LoanForm;