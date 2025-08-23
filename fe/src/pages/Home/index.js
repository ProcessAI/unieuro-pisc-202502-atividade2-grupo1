import React, { useState, useEffect } from 'react';

import SalaService from '../../services/SalaService';
import UsuarioService from '../../services/UsuarioService';
import ReservaService from '../../services/ReservaService';

import Loader from '../../components/Loader';

import { Container, CardGrid, Card } from './styles';

export default function Home() {
  const [counts, setCounts] = useState({ salas: 0, usuarios: 0, reservas: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadCounts() {
      try {
        const results = await Promise.allSettled([
          SalaService.listSala(),
          UsuarioService.listUsuario(),
          ReservaService.listReserva(),
        ]);

        const [salas, usuarios, reservas] = results.map((result) => (
          result.status === 'fulfilled' ? result.value : []
        ));

        setCounts({
          salas: salas.length,
          usuarios: usuarios.length,
          reservas: reservas.length,
        });
      } catch (error) {
        console.error('Erro ao carregar dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadCounts();
  }, []);

  return (
    <Container>
      <Loader isLoading={isLoading} />

      <h1>Dashboard</h1>

      <CardGrid>
        <Card>
          <h2>Salas</h2>
          <span>{counts.salas}</span>
          <p>Cadastradas</p>
        </Card>

        <Card>
          <h2>Usuários</h2>
          <span>{counts.usuarios}</span>
          <p>Cadastrados</p>
        </Card>

        <Card>
          <h2>Reservas</h2>
          <span>{counts.reservas}</span>
          <p>Agendadas</p>
        </Card>
      </CardGrid>
    </Container>
  );
}
