import React, { useState, useEffect } from 'react';

import UsuarioService from '../../services/UsuarioService';
import Loader from '../../components/Loader';
import toast from '../../utils/toast';

import {
  Container, Form, Input, Select, Button, List, ListItem,
} from './styles';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Formulário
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

  return (
    <Container>
      <Loader isLoading={isLoading} />

      <h2>Gerenciar Usuários</h2>

      <Form onSubmit={handleSubmit}>
        <Input placeholder="Nome Completo" value={nome} onChange={(e) => setNome(e.target.value)} />

        <Input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />

        <Input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />

        <Select value={tipoUsuario} onChange={(e) => setTipoUsuario(e.target.value)}>
          <option value="comum">Comum</option>
          <option value="administrador">Administrador</option>
        </Select>

        <Button type="submit">Adicionar</Button>
      </Form>

      <List>
        {usuarios.map((usuario) => (
          <ListItem key={usuario.id_usuario}>
            <strong>{usuario.nome}</strong>
            <span>{usuario.email}</span>
            <span>{usuario.telefone}</span>
            <span>{usuario.tipo_usuario}</span>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
