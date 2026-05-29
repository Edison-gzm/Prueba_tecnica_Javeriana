import React from 'react';

function Sidebar({ activeTab, navigateTo, overdueCount }) {
  return (
    <div style={{ width: '260px', backgroundColor: '#002F6C', color: '#fff', padding: '30px 20px', display: 'flex', flexDirection: 'column', gap: '20px', boxShadow: '2px 0 5px rgba(0,0,0,0.1)' }}>
      
      {/* Contenedor con el logo local */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '20px' }}>
        <img 
          src="/logo-javeriana.png" 
          alt="Logo Javeriana" 
          style={{ width: '65px', height: '65px', objectFit: 'contain', backgroundColor: '#fff', borderRadius: '50%', padding: '5px' }}
          onError={(e) => { e.target.src = "📚"; }} // Si no encuentra la imagen, pone un emoji temporal
        />
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '18px', color: '#FFD700', letterSpacing: '0.5px' }}>Javeriana</h2>
          <p style={{ margin: '3px 0 0', opacity: 0.8, fontSize: '12px', fontWeight: '500' }}>Gestión de Biblioteca</p>
        </div>
      </div>
      
      <button onClick={() => navigateTo('books', '/catalogo')} style={{ padding: '12px 15px', backgroundColor: activeTab === 'books' ? '#004B93' : 'transparent', color: '#fff', border: 'none', borderRadius: '6px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', transition: '0.3s' }}>
        📚 Libros Disponibles
      </button>
      <button onClick={() => navigateTo('new-loan', '/registrar-prestamo')} style={{ padding: '12px 15px', backgroundColor: activeTab === 'new-loan' ? '#004B93' : 'transparent', color: '#fff', border: 'none', borderRadius: '6px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', transition: '0.3s' }}>
        ✍️ Registrar Préstamo
      </button>
      <button onClick={() => navigateTo('loans', '/historial-prestamos')} style={{ padding: '12px 15px', backgroundColor: activeTab === 'loans' ? '#004B93' : 'transparent', color: '#fff', border: 'none', borderRadius: '6px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', transition: '0.3s' }}>
        📋 Todos los Préstamos
      </button>
      <button onClick={() => navigateTo('overdue', '/prestamos-vencidos')} style={{ padding: '12px 15px', backgroundColor: activeTab === 'overdue' ? '#B22222' : 'transparent', color: '#fff', border: 'none', borderRadius: '6px', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', transition: '0.3s' }}>
        ⚠️ Préstamos Vencidos ({overdueCount})
      </button>
    </div>
  );
}

export default Sidebar;