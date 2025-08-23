import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Nav = styled.nav`
  background-color: #282c34;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px 30px;

  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 12px;
    padding: 16px;
  }
`;

export const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-size: 16px;
  font-weight: bold;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.2s ease-in-out;
  text-align: center;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary.main};
    color: #fff;
  }

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 8px 12px;
  }
`;
