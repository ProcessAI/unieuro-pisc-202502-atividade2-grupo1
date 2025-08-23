import React, { useState, useEffect, useCallback } from 'react';

import UsuarioService from '../../services/UsuarioService';
import toast from '../../utils/toast';

import Loader from '../../components/Loader';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

import {
  Container, Form, List, ListItem, DeleteButton, ErrorContainer, EmptyListContainer,
} from './styles';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Estados para controlar o Modal
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [usuarioBeingDeleted, setUsuarioBeingDeleted] = useState(null);

  // Formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('comum');

  const loadUsuarios = useCallback(async () => {
    try {
      setIsLoading(true);
      setHasError(false);

      const usuariosData = await UsuarioService.listUsuario();
      setUsuarios(usuariosData);
    } catch (error) {
      setHasError(true);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsuarios();
  }, [loadUsuarios]);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const usuario = {
        nome, email, telefone, tipo_usuario: tipoUsuario,
      };
      await UsuarioService.createUsuario(usuario);
      setNome('');
      setEmail('');
      setTelefone('');
      loadUsuarios();
      toast({ type: 'success', text: 'Usuário adicionado com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  // Funções para controlar o Modal
  function handleDeleteUsuario(usuario) {
    setUsuarioBeingDeleted(usuario);
    setIsDeleteModalVisible(true);
  }

  function handleCloseDeleteModal() {
    setIsDeleteModalVisible(false);
    setUsuarioBeingDeleted(null);
  }

  async function handleConfirmDeleteUsuario() {
    try {
      await UsuarioService.deleteUsuario(usuarioBeingDeleted.id_usuario);
      setUsuarios((prevState) => prevState.filter(
        (usuario) => usuario.id_usuario !== usuarioBeingDeleted.id_usuario,
      ));
      toast({ type: 'success', text: 'Usuário excluído com sucesso!' });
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
        title={`Tem certeza que deseja excluir o usuário "${usuarioBeingDeleted?.nome}"?`}
        confirmLabel="Excluir"
        onConfirm={handleConfirmDeleteUsuario}
        onCancel={handleCloseDeleteModal}
      >
        <p>Esta ação não poderá ser desfeita.</p>
      </Modal>

      <h2>Gerenciar Usuários</h2>

      {hasError && (
        <ErrorContainer>
          <strong>Não foi possível carregar os dados.</strong>
          <Button onClick={loadUsuarios}>Tentar Novamente</Button>
        </ErrorContainer>
      )}

      {!hasError && (
        <>
          {usuarios.length > 0 && (
            <List>
              {usuarios.map((usuario) => (
                <ListItem key={usuario.id_usuario}>

                  <div className="info">
                    <strong>{usuario.nome}</strong>
                    <small>{usuario.tipo_usuario}</small>
                    <span>{usuario.email}</span>
                    <span>{usuario.telefone}</span>
                  </div>

                  <DeleteButton type="button" onClick={() => handleDeleteUsuario(usuario)}>
                    <strong>X</strong>
                  </DeleteButton>

                </ListItem>
              ))}
            </List>
          )}

          {!isLoading && usuarios.length === 0 && (
            <EmptyListContainer>
              <p>Nenhum usuário cadastrado.</p>
            </EmptyListContainer>
          )}

          <Form onSubmit={handleSubmit}>

            <h2>Adicionar Usuário</h2>

            <Input placeholder="Nome Completo" value={nome} onChange={(e) => setNome(e.target.value)} />

            <Input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />

            <Input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />

            <Select value={tipoUsuario} onChange={(e) => setTipoUsuario(e.target.value)}>
              <option value="comum">Comum</option>
              <option value="administrador">Administrador</option>
            </Select>

            <Button type="submit">Adicionar</Button>

          </Form>
        </>
      )}
    </Container>
  );
}
