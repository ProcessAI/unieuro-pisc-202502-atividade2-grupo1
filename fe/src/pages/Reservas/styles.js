import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

    h2 {
    text-align: center;
  }
`;

export const List = styled.ul`
  width: 100%;
  max-width: 500px;
  list-style: none;
  border-bottom: 2px solid ${({ theme }) => theme.colors.gray[100]};

  h2 {
    margin-bottom: 16px;
  }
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

  .info {
    strong {
      display: block;
      color: ${({ theme }) => theme.colors.gray[900]};
    }

    span {
      font-size: 0.9rem;
      color: ${({ theme }) => theme.colors.gray[200]};
    }
  }

  .title {
    display: flex;
    align-items: center;
    gap: 4px;

    small {
      align-self: flex-start; 

      background: ${({ theme }) => theme.colors.primary.lighter};
      color: ${({ theme }) => theme.colors.primary.main};
      font-weight: bold;
      text-transform: uppercase;
      display: inline-block;

      padding: 4px;
      border-radius: 4px;
    }
  }
`;

export const Form = styled.form`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px; 
`;

export const DeleteButton = styled.button`
  background: transparent;
  border: none;
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.danger.main};
  transition: color 0.2s ease-in;

  &:hover {
    color: ${({ theme }) => theme.colors.danger.dark};
  }
`;
