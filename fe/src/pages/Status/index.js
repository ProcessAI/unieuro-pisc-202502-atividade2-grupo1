import React, { useState, useEffect } from 'react';
import api from '../../services';

export default function StatusPage() {
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados para o formulário
  const [codigo, setCodigo] = useState('');
  const [descricao, setDescricao] = useState('');

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/status');
      setStatusList(response.data);
    } catch (error) {
      console.error("Erro ao buscar status:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!codigo || !descricao) {
      alert('Código e Descrição são obrigatórios.');
      return;
    }
    try {
      const novoStatus = { codigo, descricao };
      await api.post('/status', novoStatus);
      alert('Status adicionado com sucesso!');
      // Limpa o formulário e recarrega a lista
      setCodigo('');
      setDescricao('');
      fetchData();
    } catch (error) {
      console.error("Erro ao adicionar status:", error);
      alert('Erro ao adicionar status. Verifique se o código já existe.');
    }
  };

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h2>Gerenciar Status</h2>
      {/* Formulário de Adição */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
        <input type="text" placeholder="Código (ex: SALA_LIVRE)" value={codigo} onChange={(e) => setCodigo(e.target.value)} required />
        <input type="text" placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
        <button type="submit">Adicionar Status</button>
      </form>

      {/* Lista de Status */}
      <h3>Status Cadastrados</h3>
      <ul>
        {statusList.map(status => (
          <li key={status.id_status}><strong>{status.codigo}</strong>: {status.descricao}</li>
        ))}
      </ul>
    </div>
  );
}
