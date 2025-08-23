import React, { useState, useEffect } from 'react';

// AQUI ESTÁ A CORREÇÃO:
// Agora estamos importando o arquivo 'api.js' que você acabou de renomear.
import api from '../../services';

// --- Componente da Página Home ---
export default function Home() {
  // Estados para cada tipo de dado
  const [salas, setSalas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [statusList, setStatusList] = useState([]); // Renomeado para evitar conflito

  // Estados de controle
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect para buscar todos os dados da API quando o componente é montado
  useEffect(() => {
    async function fetchAllData() {
      try {
        // Usa Promise.all para fazer todas as requisições em paralelo
        const [salasResponse, usuariosResponse, reservasResponse, statusResponse] = await Promise.all([
          api.get('/salas'),
          api.get('/usuarios'),
          api.get('/reservas'),
          api.get('/status')
        ]);

        // Atualiza os estados com os dados recebidos
        setSalas(salasResponse.data);
        setUsuarios(usuariosResponse.data);
        setReservas(reservasResponse.data);
        setStatusList(statusResponse.data);

      } catch (err) {
        setError('Não foi possível carregar os dados. Verifique se a API está rodando.');
        console.error("Erro ao buscar dados:", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchAllData();
  }, []); // O array vazio [] garante que esta função execute apenas uma vez

  // --- Renderização Condicional ---

  if (isLoading) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>Carregando dados da API...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <p style={styles.errorText}>{error}</p>
      </div>
    );
  }

  // --- Renderização Principal ---
  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>Painel de Controle</h1>

      <div style={styles.grid}>
        {/* Seção de Salas */}
        <div style={styles.section}>
          <h2 style={styles.title}>Salas</h2>
          {salas.length > 0 ? (
            <ul style={styles.list}>
              {salas.map((sala) => (
                <li key={sala.id_sala} style={styles.listItem}>
                  <strong style={styles.salaNome}>{sala.nome}</strong>
                  <span>Capacidade: {sala.capacidade}</span>
                </li>
              ))}
            </ul>
          ) : <p style={styles.infoText}>Nenhuma sala encontrada.</p>}
        </div>

        {/* Seção de Usuários */}
        <div style={styles.section}>
          <h2 style={styles.title}>Usuários</h2>
          {usuarios.length > 0 ? (
            <ul style={styles.list}>
              {usuarios.map((usuario) => (
                <li key={usuario.id_usuario} style={styles.listItem}>
                  <strong>{usuario.nome}</strong>
                  <span>{usuario.email}</span>
                </li>
              ))}
            </ul>
          ) : <p style={styles.infoText}>Nenhum usuário encontrado.</p>}
        </div>

        {/* Seção de Reservas */}
        <div style={styles.section}>
          <h2 style={styles.title}>Reservas</h2>
          {reservas.length > 0 ? (
            <ul style={styles.list}>
              {reservas.map((reserva) => (
                <li key={reserva.id_reserva} style={styles.listItemColumn}>
                  <strong>Reserva de {reserva.nome_usuario || 'Usuário Desconhecido'}</strong>
                  <span>Sala: {reserva.nome_sala || 'Sala Desconhecida'}</span>
                  <small>Início: {new Date(reserva.data_inicio).toLocaleString('pt-BR')}</small>
                  <small>Fim: {new Date(reserva.data_fim).toLocaleString('pt-BR')}</small>
                </li>
              ))}
            </ul>
          ) : <p style={styles.infoText}>Nenhuma reserva encontrada.</p>}
        </div>

        {/* Seção de Status */}
        <div style={styles.section}>
          <h2 style={styles.title}>Status</h2>
          {statusList.length > 0 ? (
            <ul style={styles.list}>
              {statusList.map((status) => (
                <li key={status.id_status} style={styles.listItem}>
                  <strong>{status.codigo}</strong>
                  <span>{status.descricao}</span>
                </li>
              ))}
            </ul>
          ) : <p style={styles.infoText}>Nenhum status encontrado.</p>}
        </div>
      </div>
    </div>
  );
}


// --- Estilos Básicos ---
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '20px',
  },
  mainTitle: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '32px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
  },
  section: {
    backgroundColor: '#f4f4f9',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: {
    color: '#333',
    marginBottom: '16px',
    textAlign: 'center',
    borderBottom: '2px solid #ddd',
    paddingBottom: '8px',
  },
  list: {
    listStyleType: 'none',
    padding: 0,
  },
  listItem: {
    backgroundColor: '#fff',
    padding: '12px 16px',
    margin: '8px 0',
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.9em',
  },
  listItemColumn: {
    backgroundColor: '#fff',
    padding: '12px 16px',
    margin: '8px 0',
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '4px',
  },
  salaNome: {
    color: '#0056b3',
    fontSize: '1.1em',
  },
  errorText: {
    textAlign: 'center',
    color: 'red',
    fontWeight: 'bold',
  },
  infoText: {
    textAlign: 'center',
    color: '#777',
  }
};
