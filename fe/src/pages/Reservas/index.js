import React, { useState, useEffect } from 'react';
import api from '../../services';

export default function ReservasPage() {
  const [reservas, setReservas] = useState([]);
  const [salas, setSalas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados para o formulário
  const [idSala, setIdSala] = useState('');
  const [idUsuario, setIdUsuario] = useState('');
  const [idStatus, setIdStatus] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [res, salasRes, usuariosRes, statusRes] = await Promise.all([
        api.get('/reservas'),
        api.get('/salas'),
        api.get('/usuarios'),
        api.get('/status')
      ]);
      setReservas(res.data);
      setSalas(salasRes.data);
      setUsuarios(usuariosRes.data);
      setStatusList(statusRes.data);

      // Pré-seleciona os primeiros itens dos dropdowns se existirem
      if (salasRes.data.length > 0) setIdSala(salasRes.data[0].id_sala);
      if (usuariosRes.data.length > 0) setIdUsuario(usuariosRes.data[0].id_usuario);
      if (statusRes.data.length > 0) setIdStatus(statusRes.data[0].id_status);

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
    if (!idSala || !idUsuario || !idStatus || !dataInicio || !dataFim) {
      alert('Todos os campos são obrigatórios.');
      return;
    }
    try {
      const novaReserva = {
        id_sala: idSala,
        id_usuario: idUsuario,
        id_status: idStatus,
        data_inicio: dataInicio,
        data_fim: dataFim,
      };
      await api.post('/reservas', novaReserva);
      alert('Reserva criada com sucesso!');
      fetchData(); // Recarrega a lista
    } catch (error) {
      console.error("Erro ao criar reserva:", error);
      alert('Erro ao criar reserva. Verifique se já não existe uma reserva neste horário.');
    }
  };

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h2>Gerenciar Reservas</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
        <select value={idSala} onChange={(e) => setIdSala(e.target.value)}><option>Selecione uma Sala</option>{salas.map(s => <option key={s.id_sala} value={s.id_sala}>{s.nome}</option>)}</select>
        <select value={idUsuario} onChange={(e) => setIdUsuario(e.target.value)}><option>Selecione um Usuário</option>{usuarios.map(u => <option key={u.id_usuario} value={u.id_usuario}>{u.nome}</option>)}</select>
        <select value={idStatus} onChange={(e) => setIdStatus(e.target.value)}><option>Selecione um Status</option>{statusList.map(st => <option key={st.id_status} value={st.id_status}>{st.descricao}</option>)}</select>
        <input type="datetime-local" value={dataInicio} onChange={(e) => setDataInicio(e.target.value)} />
        <input type="datetime-local" value={dataFim} onChange={(e) => setDataFim(e.target.value)} />
        <button type="submit">Adicionar Reserva</button>
      </form>

      <h3>Reservas Agendadas</h3>
      <ul>
        {reservas.map(reserva => (
          <li key={reserva.id_reserva}>
            <strong>{reserva.nome_sala}</strong> por <strong>{reserva.nome_usuario}</strong>
            <br />
            <small>De: {new Date(reserva.data_inicio).toLocaleString('pt-BR')} | Até: {new Date(reserva.data_fim).toLocaleString('pt-BR')}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
