import React, { useState, useEffect } from 'react';

import UsuarioService from '../../services/UsuarioService';
import toast from '../../utils/toast';

import Loader from '../../components/Loader';
import Input from '../../components/Input';
import Select from '../../components/Select';
import Button from '../../components/Button';

import {
  Container, Form, List, ListItem, DeleteButton,
} from './styles';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('comum');

  async function loadUsuarios() {
    try {
      setIsLoading(true);
      const usuariosData = await UsuarioService.listUsuario();
      setUsuarios(usuariosData);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadUsuarios();
  }, []);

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
      toast({ type: 'success', text: 'Sala adicionada com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  async function handleDeleteUsuario(usuarioId) {
    try {
      if (!window.confirm('Tem certeza que deseja excluir este usuário?')) {
        return;
      }

      await UsuarioService.deleteUsuario(usuarioId);

      setUsuarios((prevState) => prevState.filter((usuario) => usuario.id_usuario !== usuarioId));

      toast({ type: 'success', text: 'Usuário excluído com sucesso!' });
    } catch (error) {
      toast({ type: 'danger', text: error.message });
    }
  }

  return (
    <Container>
      <Loader isLoading={isLoading} />

      <List>
        <h2>Gerenciar Usuários</h2>

        {usuarios.map((usuario) => (
          <ListItem key={usuario.id_usuario}>
            <div className="info">
              <strong>{usuario.nome}</strong>
              <small>{usuario.tipo_usuario}</small>
              <span>{usuario.email}</span>
              <span>{usuario.telefone}</span>
            </div>

            <DeleteButton type="button" onClick={() => handleDeleteUsuario(usuario.id_usuario)}>
              <strong>X</strong>
            </DeleteButton>
          </ListItem>
        ))}
      </List>

      <Form onSubmit={handleSubmit}>

        <h2>Gerenciar Usuários</h2>

        <Input placeholder="Nome Completo" value={nome} onChange={(e) => setNome(e.target.value)} />

        <Input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />

        <Input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />

        <Select value={tipoUsuario} onChange={(e) => setTipoUsuario(e.target.value)}>
          <option value="comum">Comum</option>
          <option value="administrador">Administrador</option>
        </Select>

        <Button type="submit">Adicionar</Button>
      </Form>

    </Container>
  );
}
