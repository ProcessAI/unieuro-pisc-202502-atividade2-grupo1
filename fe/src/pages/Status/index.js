import React, { useState, useEffect, useCallback } from 'react';

import StatusService from '../../services/StatusService';
import toast from '../../utils/toast';

import Loader from '../../components/Loader';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Modal from '../../components/Modal'; // Importa o Modal

import {
  Container, Form, List, ListItem, DeleteButton, ErrorContainer, EmptyListContainer,
} from './styles';

export default function Status() {
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Estados para controlar o Modal
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [statusBeingDeleted, setStatusBeingDeleted] = useState(null);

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

  // Funções para controlar o Modal
  function handleDeleteStatus(status) {
    setStatusBeingDeleted(status);
    setIsDeleteModalVisible(true);
  }

  function handleCloseDeleteModal() {
    setIsDeleteModalVisible(false);
    setStatusBeingDeleted(null);
  }

  async function handleConfirmDeleteStatus() {
    try {
      await StatusService.deleteStatus(statusBeingDeleted.id_status);
      setStatusList((prevState) => prevState.filter(
        (status) => status.id_status !== statusBeingDeleted.id_status,
      ));
      toast({ type: 'success', text: 'Status excluído com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    } finally {
      handleCloseDeleteModal();
    }
  }

  return (
    <Container>
      <Loader isLoading={isLoading} />

      <Modal
        danger
        visible={isDeleteModalVisible}
        title={`Tem certeza que deseja excluir o status "${statusBeingDeleted?.codigo}"?`}
        confirmLabel="Excluir"
        onConfirm={handleConfirmDeleteStatus}
        onCancel={handleCloseDeleteModal}
      >
        <p>Esta ação não poderá ser desfeita.</p>
      </Modal>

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
                  <DeleteButton type="button" onClick={() => handleDeleteStatus(status)}>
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
