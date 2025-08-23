import React, { useState, useEffect } from 'react';

import StatusService from '../../services/StatusService';
import Loader from '../../components/Loader';
import toast from '../../utils/toast';
import Input from '../../components/Input';
import Button from '../../components/Button';

import {
  Container, Form, List, ListItem, DeleteButton,
} from './styles';

export default function Status() {
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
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

  async function handleDeleteStatus(statusId) {
    try {
      // eslint-disable-next-line no-alert
      if (!window.confirm('Tem certeza que deseja excluir este status?')) {
        return;
      }

      await StatusService.deleteStatus(statusId);

      setStatusList((prevState) => prevState.filter((status) => status.id_status !== statusId));

      toast({ type: 'success', text: 'Status excluído com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  return (
    <Container>

      <Loader isLoading={isLoading} />

      <List>

        <h2>Gerenciar Status</h2>

        {statusList.map((status) => (
          <ListItem key={status.id_status}>
            <div className="info">
              <strong>{status.codigo}</strong>
              <span>{status.descricao}</span>
            </div>

            <DeleteButton type="button" onClick={() => handleDeleteStatus(status.id_status)}>
              <strong>X</strong>
            </DeleteButton>

          </ListItem>
        ))}

      </List>

      <Form onSubmit={handleSubmit}>

        <h2>Adicionar Status</h2>

        <Input placeholder="Código (ex: SALA_DISPONIVEL)" value={codigo} onChange={(e) => setCodigo(e.target.value)} />

        <Input placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} />

        <Button type="submit">Adicionar</Button>
      </Form>

    </Container>
  );
}
