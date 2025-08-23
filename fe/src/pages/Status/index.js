import React, { useState, useEffect } from 'react';

import StatusService from '../../services/StatusService';
import Loader from '../../components/Loader';
import toast from '../../utils/toast';

import {
  Container, Form, Input, Button, List, ListItem,
} from './styles';

export default function Status() {
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Formulário
  const [codigo, setCodigo] = useState('');
  const [descricao, setDescricao] = useState('');

  async function loadStatus() {
    try {
      setIsLoading(true);
      const statusData = await StatusService.listStatus();
      setStatusList(statusData);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadStatus();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const status = { codigo, descricao };
      await StatusService.createStatus(status);
      setCodigo('');
      setDescricao('');
      loadStatus();
      toast({ type: 'success', text: 'Sala adicionada com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  return (
    <Container>
      <Loader isLoading={isLoading} />
      <h2>Gerenciar Status</h2>
      <Form onSubmit={handleSubmit}>
        <Input placeholder="Código (ex: SALA_DISPONIVEL)" value={codigo} onChange={(e) => setCodigo(e.target.value)} />
        <Input placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        <Button type="submit">Adicionar</Button>
      </Form>

      <List>
        {statusList.map((status) => (
          <ListItem key={status.id_status}>
            <strong>{status.codigo}</strong>
            <span>{status.descricao}</span>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
