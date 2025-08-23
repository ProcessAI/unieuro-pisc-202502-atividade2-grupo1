import styled from 'styled-components';

export const Container = styled.div`
  h1 {
    font-size: 2rem;
    color: #333;
    margin-bottom: 2rem;
  }
`;

export const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

export const Card = styled.div`
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  text-align: center;

  h2 {
    color: #555;
    margin-bottom: 1rem;
  }

  span {
    font-size: 3rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.primary.main};
  }

  p {
    color: #777;
    margin-top: 0.5rem;
  }
`;
