import React from 'react';

function LoanList({ loans, handleReturn, isOverdueView, isLoading }) {
  // Si está cargando desde la API, mostramos un mensaje estético de carga
  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', fontSize: '18px', color: '#555', fontWeight: '500' }}>
        ⏳ Cargando información de la biblioteca... Por favor, espere.
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ color: '#333', marginBottom: '30px', fontSize: '28px' }}>
        {isOverdueView ? '⚠️ Alertas de Préstamos Vencidos' : '📋 Historial General de Préstamos'}
      </h1>
      <div style={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        {loans.length === 0 ? (
          <p style={{ padding: '30px', textAlign: 'center', color: '#28a745', fontWeight: 'bold', margin: 0 }}>
            {isOverdueView ? '✅ Excelente: No hay ningún préstamo vencido en el sistema actualmente.' : '✅ No hay registros de préstamos para mostrar.'}
          </p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: isOverdueView ? '#FFF5F5' : '#f8f9fa', borderBottom: `2px solid ${isOverdueView ? '#FED7D7' : '#edf2f7'}` }}>
              <tr>
                <th style={{ padding: '15px', color: isOverdueView ? '#C53030' : '#333' }}>ID</th>
                <th style={{ padding: '15px', color: isOverdueView ? '#C53030' : '#333' }}>Libro</th>
                <th style={{ padding: '15px', color: isOverdueView ? '#C53030' : '#333' }}>Usuario</th>
                <th style={{ padding: '15px', color: isOverdueView ? '#C53030' : '#333' }}>Préstamo</th>
                <th style={{ padding: '15px', color: isOverdueView ? '#C53030' : '#333' }}>Vence</th>
                <th style={{ padding: '15px', color: isOverdueView ? '#C53030' : '#333' }}>Estado</th>
                <th style={{ padding: '15px', color: isOverdueView ? '#C53030' : '#333' }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {loans.map((loan) => (
                <tr key={loan.id} style={{ borderBottom: '1px solid #edf2f7', backgroundColor: isOverdueView ? '#FFF5F5' : 'transparent' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{loan.id}</td>
                  <td style={{ padding: '15px' }}>{loan.book_title}</td>
                  <td style={{ padding: '15px' }}>{loan.user_id}</td>
                  <td style={{ padding: '15px' }}>{new Date(loan.loan_date).toLocaleDateString()}</td>
                  <td style={{ padding: '15px', color: isOverdueView ? '#C53030' : '#333', fontWeight: isOverdueView ? 'bold' : 'normal' }}>
                    {new Date(loan.due_date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '15px' }}>
                    <span style={{ padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', backgroundColor: loan.status === 'ACTIVO' ? '#FFF2CC' : '#E2F0D9', color: loan.status === 'ACTIVO' ? '#7F6000' : '#385723' }}>
                      {loan.status}
                    </span>
                  </td>
                  <td style={{ padding: '15px' }}>
                    {loan.status === 'ACTIVO' && (
                      <button onClick={() => handleReturn(loan.id)} style={{ padding: '6px 12px', backgroundColor: isOverdueView ? '#C53030' : '#004B93', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
                        {isOverdueView ? 'Registrar Devolución' : 'Devolver Libro'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default LoanList;