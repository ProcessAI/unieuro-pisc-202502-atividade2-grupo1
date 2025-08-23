import React, { useState, useEffect } from 'react';
import api from '../../services';

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados para o formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('comum'); // Valor padrão

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/usuarios');
      setUsuarios(response.data);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nome || !email) {
      alert('Nome e E-mail são obrigatórios.');
      return;
    }
    try {
      const novoUsuario = { nome, email, telefone, tipo_usuario: tipoUsuario };
      await api.post('/usuarios', novoUsuario);
      alert('Usuário adicionado com sucesso!');
      // Limpa o formulário e recarrega a lista
      setNome('');
      setEmail('');
      setTelefone('');
      fetchData();
    } catch (error) {
      console.error("Erro ao adicionar usuário:", error);
      alert('Erro ao adicionar usuário. Verifique se o e-mail já está em uso.');
    }
  };

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h2>Gerenciar Usuários</h2>
      {/* Formulário de Adição */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input type="text" placeholder="Nome Completo" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="tel" placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
        <select value={tipoUsuario} onChange={(e) => setTipoUsuario(e.target.value)}>
          <option value="comum">Comum</option>
          <option value="administrador">Administrador</option>
        </select>
        <button type="submit">Adicionar Usuário</button>
      </form>

      {/* Lista de Usuários */}
      <h3>Usuários Cadastrados</h3>
      <ul>
        {usuarios.map(usuario => (
          <li key={usuario.id_usuario}>{usuario.nome} - {usuario.email}</li>
        ))}
      </ul>
    </div>
  );
}
