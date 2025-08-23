import React, { useState, useEffect } from 'react';
import api from '../../services';

export default function SalasPage() {
  const [salas, setSalas] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados para o formulário
  const [nome, setNome] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [idStatus, setIdStatus] = useState('');

  // Função para buscar os dados
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [salasRes, statusRes] = await Promise.all([
        api.get('/salas'),
        api.get('/status')
      ]);
      setSalas(salasRes.data);
      setStatusList(statusRes.data);
      if (statusRes.data.length > 0) {
        setIdStatus(statusRes.data[0].id_status); // Pré-seleciona o primeiro status
      }
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nome || !capacidade || !idStatus) {
      alert('Por favor, preencha todos os campos.');
      return;
    }
    try {
      const novaSala = { nome, capacidade: parseInt(capacidade), id_status: idStatus };
      await api.post('/salas', novaSala);
      alert('Sala adicionada com sucesso!');
      // Limpa o formulário e recarrega a lista
      setNome('');
      setCapacidade('');
      fetchData();
    } catch (error) {
      console.error("Erro ao adicionar sala:", error);
      alert('Erro ao adicionar sala.');
    }
  };

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h2>Gerenciar Salas</h2>
      {/* Formulário de Adição */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
        <input type="text" placeholder="Nome da Sala" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <input type="number" placeholder="Capacidade" value={capacidade} onChange={(e) => setCapacidade(e.target.value)} required />
        <select value={idStatus} onChange={(e) => setIdStatus(e.target.value)} required>
          {statusList.map(status => (
            <option key={status.id_status} value={status.id_status}>{status.descricao}</option>
          ))}
        </select>
        <button type="submit">Adicionar Sala</button>
      </form>

      {/* Lista de Salas */}
      <h3>Salas Cadastradas</h3>
      <ul>
        {salas.map(sala => (
          <li key={sala.id_sala}>{sala.nome} - Capacidade: {sala.capacidade}</li>
        ))}
      </ul>
    </div>
  );
}
