import styled from 'styled-components';

export const Container = styled.div`
  h2 { margin-bottom: 1.5rem; }
`;

export const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
  align-items: center;

  button {
    grid-column: span 2;
  }
`;

export const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
`;

export const Select = styled.select`
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
`;

export const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  background-color: ${({ theme }) => theme.colors.primary.main};
  color: white;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  &:hover { background-color: ${({ theme }) => theme.colors.primary.dark}; }
`;

export const List = styled.ul`
  list-style: none;
`;

export const ListItem = styled.li`
  background: #fff;
  padding: 1rem;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-wrap: wrap;
`;
