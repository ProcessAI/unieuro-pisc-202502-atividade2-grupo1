/* eslint-disable react/jsx-one-expression-per-line */
/* eslint-disable max-len */
import React, { useState, useEffect } from 'react';

import ReservaService from '../../services/ReservaService';
import SalaService from '../../services/SalaService';
import UsuarioService from '../../services/UsuarioService';
import StatusService from '../../services/StatusService';

import Loader from '../../components/Loader';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import toast from '../../utils/toast';

import {
  Container, Form, List, ListItem, DeleteButton,
} from './styles';

export default function Reservas() {
  const [reservas, setReservas] = useState([]);
  const [salas, setSalas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [idSala, setIdSala] = useState('');
  const [idUsuario, setIdUsuario] = useState('');
  const [idStatus, setIdStatus] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  async function loadData() {
    try {
      setIsLoading(true);
      const [reservasData, salasData, usuariosData, statusData] = await Promise.all([
        ReservaService.listReserva(),
        SalaService.listSala(),
        UsuarioService.listUsuario(),
        StatusService.listStatus(),
      ]);
      setReservas(reservasData);
      setSalas(salasData);
      setUsuarios(usuariosData);
      setStatusList(statusData);

      if (salasData.length > 0) setIdSala(salasData[0].id_sala);
      if (usuariosData.length > 0) setIdUsuario(usuariosData[0].id_usuario);
      if (statusData.length > 0) setIdStatus(statusData[0].id_status);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const reserva = {
        id_sala: idSala,
        id_usuario: idUsuario,
        id_status: idStatus,
        data_inicio: dataInicio,
        data_fim: dataFim,
      };
      await ReservaService.createReserva(reserva);
      loadData();
      toast({ type: 'success', text: 'Sala adicionada com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  async function handleDeleteReserva(reservaId) {
    try {
      if (!window.confirm('Tem certeza que deseja excluir esta reserva?')) {
        return;
      }

      await ReservaService.deleteReserva(reservaId);

      setReservas((prevState) => prevState.filter((reserva) => reserva.id_reserva !== reservaId));

      toast({ type: 'success', text: 'Reserva excluída com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  return (
    <Container>

      <Loader isLoading={isLoading} />

      <List>
        <h2>Gerenciar Reservas</h2>

        {reservas.map((reserva) => (
          <ListItem key={reserva.id_reserva}>
            <div className="info">

              <div className="title">
                <strong>{reserva.nome_sala} por</strong> <small>{reserva.nome_usuario}</small>
              </div>

              <span>
                {new Date(reserva.data_inicio).toLocaleString('pt-BR')}
                {' até '}
                {new Date(reserva.data_fim).toLocaleString('pt-BR')}
              </span>

            </div>

            <DeleteButton type="button" onClick={() => handleDeleteReserva(reserva.id_reserva)}>
              <strong>X</strong>
            </DeleteButton>

          </ListItem>
        ))}
      </List>

      <Form onSubmit={handleSubmit}>

        <h2>Gerenciar Reservas</h2>

        <Select value={idSala} onChange={(e) => setIdSala(e.target.value)}>
          {salas.map((sala) => <option key={sala.id_sala} value={sala.id_sala}>{sala.nome}</option>)}
        </Select>

        <Select value={idUsuario} onChange={(e) => setIdUsuario(e.target.value)}>
          {usuarios.map((usuario) => <option key={usuario.id_usuario} value={usuario.id_usuario}>{usuario.nome}</option>)}
        </Select>

        <Select value={idStatus} onChange={(e) => setIdStatus(e.target.value)}>
          {statusList.map((status) => <option key={status.id_status} value={status.id_status}>{status.descricao}</option>)}
        </Select>

        <Input type="datetime-local" value={dataInicio} onChange={(e) => setDataInicio(e.target.value)} />

        <Input type="datetime-local" value={dataFim} onChange={(e) => setDataFim(e.target.value)} />

        <Button type="submit">Adicionar</Button>
      </Form>

    </Container>
  );
}
