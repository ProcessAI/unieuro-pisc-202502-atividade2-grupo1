import React, { useState, useEffect, useCallback } from 'react';

import SalaService from '../../services/SalaService';
import StatusService from '../../services/StatusService';
import toast from '../../utils/toast';

import Loader from '../../components/Loader';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';

import {
  Container, Form, List, ListItem, DeleteButton, ErrorContainer, EmptyListContainer,
} from './styles';

export default function Salas() {
  const [salas, setSalas] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [nome, setNome] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [idStatus, setIdStatus] = useState('');

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setHasError(false); // Reseta o erro a cada nova tentativa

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
      setHasError(true); // Ativa o estado de erro se a API falhar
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

  async function handleDeleteSala(salaId) {
    try {
      // eslint-disable-next-line no-alert
      if (!window.confirm('Tem certeza que deseja excluir esta sala?')) return;
      await SalaService.deleteSala(salaId);
      setSalas((prevState) => prevState.filter((sala) => sala.id_sala !== salaId));
      toast({ type: 'success', text: 'Sala excluída com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  return (
    <Container>
      <Loader isLoading={isLoading} />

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
                  <DeleteButton type="button" onClick={() => handleDeleteSala(sala.id_sala)}>
                    <strong>X</strong>
                  </DeleteButton>
                </ListItem>
              ))}
            </List>
          )}

          {!isLoading && salas.length === 0 && (
            <EmptyListContainer>
              <p>Nenhuma sala cadastrada.</p>
            </EmptyListContainer>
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
