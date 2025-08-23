import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
      <nav style={styles.nav}>
        <Link to="/" style={styles.navLink}>Dashboard</Link>
        <Link to="/salas" style={styles.navLink}>Salas</Link>
        <Link to="/usuarios" style={styles.navLink}>Usuários</Link>
        <Link to="/reservas" style={styles.navLink}>Reservas</Link>
        <Link to="/status" style={styles.navLink}>Status</Link>
      </nav>
      <main style={styles.main}>
        <Outlet /> {/* O conteúdo da página atual será renderizado aqui */}
      </main>
    </div>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    padding: '20px',
    backgroundColor: '#333',
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  main: {
    padding: '20px',
  },
};
