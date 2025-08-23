import React, { useState, useEffect } from 'react';

import SalaService from '../../services/SalaService';
import StatusService from '../../services/StatusService';
import toast from '../../utils/toast';

import Loader from '../../components/Loader';

import {
  Container, Form, Input, Select, Button, List, ListItem,
} from './styles';

export default function Salas() {
  const [salas, setSalas] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Formulário
  const [nome, setNome] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [idStatus, setIdStatus] = useState('');

  async function loadData() {
    try {
      setIsLoading(true);
      const [salasData, statusData] = await Promise.all([
        SalaService.listSala(),
        StatusService.listStatus(),
      ]);
      setSalas(salasData);
      setStatusList(statusData);
      if (statusData.length > 0) {
        setIdStatus(statusData[0].id_status);
      }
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
      const sala = { nome, capacidade: Number(capacidade), id_status: idStatus };
      await SalaService.createSala(sala);
      setNome('');
      setCapacidade('');
      loadData(); // Recarrega a lista
      toast({ type: 'success', text: 'Sala adicionada com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  return (
    <Container>
      <Loader isLoading={isLoading} />
      <h2>Gerenciar Salas</h2>
      <Form onSubmit={handleSubmit}>
        <Input placeholder="Nome da Sala" value={nome} onChange={(e) => setNome(e.target.value)} />
        <Input type="number" placeholder="Capacidade" value={capacidade} onChange={(e) => setCapacidade(e.target.value)} />
        <Select value={idStatus} onChange={(e) => setIdStatus(e.target.value)}>
          {statusList.map((status) => (
            <option key={status.id_status} value={status.id_status}>{status.descricao}</option>
          ))}
        </Select>
        <Button type="submit">Adicionar</Button>
      </Form>

      <List>
        {salas.map((sala) => (
          <ListItem key={sala.id_sala}>
            <strong>{sala.nome}</strong>
            <span>
              Capacidade:
              {sala.capacidade}
            </span>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
