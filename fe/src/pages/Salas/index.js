import React, { useState, useEffect, useCallback } from 'react';

import SalaService from '../../services/SalaService';
import StatusService from '../../services/StatusService';
import toast from '../../utils/toast';

import Loader from '../../components/Loader';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

import {
  Container, Form, List, ListItem, DeleteButton, ErrorContainer, EmptyListContainer,
} from './styles';

export default function Salas() {
  const [salas, setSalas] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Estados para controlar o Modal
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [salaBeingDeleted, setSalaBeingDeleted] = useState(null);

  // Formulário
  const [nome, setNome] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [idStatus, setIdStatus] = useState('');

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setHasError(false);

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
      setHasError(true);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const sala = { nome, capacidade: Number(capacidade), id_status: idStatus };
      await SalaService.createSala(sala);
      setNome('');
      setCapacidade('');
      loadData();
      toast({ type: 'success', text: 'Sala adicionada com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  // Funções para controlar o Modal
  function handleDeleteSala(sala) {
    setSalaBeingDeleted(sala);
    setIsDeleteModalVisible(true);
  }

  function handleCloseDeleteModal() {
    setIsDeleteModalVisible(false);
    setSalaBeingDeleted(null);
  }

  async function handleConfirmDeleteSala() {
    try {
      await SalaService.deleteSala(salaBeingDeleted.id_sala);

      setSalas((prevState) => prevState.filter(
        (sala) => sala.id_sala !== salaBeingDeleted.id_sala,
      ));

      toast({ type: 'success', text: 'Sala excluída com sucesso!' });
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
        title={`Tem certeza que deseja excluir a sala "${salaBeingDeleted?.nome}"?`}
        confirmLabel="Excluir"
        onConfirm={handleConfirmDeleteSala}
        onCancel={handleCloseDeleteModal}
      >
        <p>Esta ação não poderá ser desfeita.</p>
      </Modal>

      <h2>Gerenciar Salas</h2>

      {hasError && (
        <ErrorContainer>
          <strong>Não foi possível carregar os dados.</strong>
          <Button onClick={loadData}>Tentar Novamente</Button>
        </ErrorContainer>
      )}

      {!hasError && (
        <>
          {salas.length > 0 && (
            <List>
              {salas.map((sala) => (
                <ListItem key={sala.id_sala}>

                  <div className="info">
                    <strong>{sala.nome}</strong>
                    <span>
                      Capacidade:
                      {sala.capacidade}
                    </span>
                  </div>

                  <DeleteButton type="button" onClick={() => handleDeleteSala(sala)}>
                    <strong>X</strong>
                  </DeleteButton>

                </ListItem>
              ))}
            </List>
          )}

          {!isLoading && salas.length === 0 && (
            <EmptyListContainer><p>Nenhuma sala cadastrada.</p></EmptyListContainer>
          )}

          <Form onSubmit={handleSubmit}>

            <h2>Adicionar Sala</h2>

            <Input placeholder="Nome da Sala" value={nome} onChange={(e) => setNome(e.target.value)} />

            <Input type="number" placeholder="Capacidade" value={capacidade} onChange={(e) => setCapacidade(e.target.value)} />

            <Select value={idStatus} onChange={(e) => setIdStatus(e.target.value)}>
              {statusList.map((status) => (
                <option key={status.id_status} value={status.id_status}>{status.descricao}</option>
              ))}
            </Select>

            <Button type="submit">Adicionar</Button>
          </Form>
        </>
      )}
    </Container>
  );
}
