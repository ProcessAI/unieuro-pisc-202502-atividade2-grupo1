import React from 'react';
import { Nav, NavLink } from './styles';

export default function Header() {
  return (
    <Nav>
      <NavLink to="/">Dashboard</NavLink>
      <NavLink to="/salas">Salas</NavLink>
      <NavLink to="/usuarios">Usuários</NavLink>
      <NavLink to="/reservas">Reservas</NavLink>
      <NavLink to="/status">Status</NavLink>
    </Nav>
  );
}
