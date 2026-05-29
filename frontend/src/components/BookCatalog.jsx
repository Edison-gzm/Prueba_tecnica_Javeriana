import React from 'react';

function BookCatalog({ books, searchIsbn, setSearchIsbn, searchResult, setSearchResult, handleSearchAvailability, isLoading }) {
  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', fontSize: '18px', color: '#555', fontWeight: '500' }}>
        ⏳ Cargando catálogo de libros... Por favor, espere.
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#333', margin: 0, fontSize: '28px' }}>Catálogo de Libros</h1>
        <form onSubmit={handleSearchAvailability} style={{ display: 'flex', gap: '10px' }}>
          <input type="number" placeholder="Buscar ISBN del libro..." value={searchIsbn} onChange={(e) => setSearchIsbn(e.target.value)} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', width: '220px' }} required />
          <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#002F6C', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Consultar</button>
        </form>
      </div>

      {searchResult && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '30px', borderLeft: `5px solid ${searchResult.error ? '#dc3545' : searchResult.is_available ? '#28a745' : '#ffc107'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            {searchResult.error ? (
              <p style={{ margin: 0, color: '#dc3545', fontWeight: 'bold' }}>⚠️ {searchResult.error}</p>
            ) : (
              <div>
                <h4 style={{ margin: '0 0 5px 0' }}>🔍 Resultado: {searchResult.title}</h4>
                <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>Área: {searchResult.knowledge_area} | Disponibles: <strong>{searchResult.available_copies}</strong></p>
                <span style={{ display: 'inline-block', marginTop: '10px', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', backgroundColor: searchResult.is_available ? '#E2F0D9' : '#FFF2CC', color: searchResult.is_available ? '#385723' : '#7F6000' }}>
                  {searchResult.is_available ? '✅ DISPONIBLE' : '❌ SIN STOCK'}
                </span>
              </div>
            )}
          </div>
          <button onClick={() => { setSearchResult(null); setSearchIsbn(''); }} style={{ padding: '8px 12px', backgroundColor: '#f0f0f0', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', color: '#555' }}>
            Limpiar Filtro X
          </button>
        </div>
      )}

      <div style={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #edf2f7' }}>
            <tr>
              <th style={{ padding: '15px' }}>ISBN</th>
              <th style={{ padding: '15px' }}>Título del Libro</th>
              <th style={{ padding: '15px' }}>Área de Conocimiento</th>
              <th style={{ padding: '15px' }}>Ejemplares Libres</th>
              <th style={{ padding: '15px' }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.isbn} style={{ borderBottom: '1px solid #edf2f7' }}>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{book.isbn}</td>
                <td style={{ padding: '15px' }}>{book.title}</td>
                <td style={{ padding: '15px' }}>{book.knowledge_area}</td>
                <td style={{ padding: '15px' }}>{book.available_copies}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', backgroundColor: book.available_copies > 0 ? '#D4EDDA' : '#F8D7DA', color: book.available_copies > 0 ? '#155724' : '#721C24' }}>
                    {book.available_copies > 0 ? 'Disponible' : 'Agotado'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookCatalog;