import React, { useState, useEffect, useCallback } from 'react';

import StatusService from '../../services/StatusService';
import toast from '../../utils/toast';

import Loader from '../../components/Loader';
import Input from '../../components/Input';
import Button from '../../components/Button';

import {
  Container, Form, List, ListItem, DeleteButton, ErrorContainer, EmptyListContainer,
} from './styles';

export default function Status() {
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Formulário
  const [codigo, setCodigo] = useState('');
  const [descricao, setDescricao] = useState('');

  const loadStatus = useCallback(async () => {
    try {
      setIsLoading(true);
      setHasError(false);

      const statusData = await StatusService.listStatus();
      setStatusList(statusData);
    } catch (error) {
      setHasError(true);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const status = { codigo, descricao };
      await StatusService.createStatus(status);
      setCodigo('');
      setDescricao('');
      loadStatus();
      toast({ type: 'success', text: 'Status adicionado com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  async function handleDeleteStatus(statusId) {
    try {
      // eslint-disable-next-line no-alert
      if (!window.confirm('Tem certeza que deseja excluir este status?')) return;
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

      <h2>Gerenciar Status</h2>

      {hasError && (
        <ErrorContainer>
          <strong>Não foi possível carregar os dados.</strong>
          <Button onClick={loadStatus}>Tentar Novamente</Button>
        </ErrorContainer>
      )}

      {!hasError && (
        <>
          {statusList.length > 0 && (
            <List>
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
          )}

          {!isLoading && statusList.length === 0 && (
            <EmptyListContainer>
              <p>Nenhum status cadastrado.</p>
            </EmptyListContainer>
          )}

          <Form onSubmit={handleSubmit}>
            <h2>Adicionar Status</h2>
            <Input placeholder="Código (ex: SALA_DISPONIVEL)" value={codigo} onChange={(e) => setCodigo(e.target.value)} />
            <Input placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
            <Button type="submit">Adicionar</Button>
          </Form>
        </>
      )}
    </Container>
  );
}
