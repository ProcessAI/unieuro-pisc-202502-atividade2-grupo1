import styled, { keyframes } from 'styled-components';

const messageIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(100px);
  }
  to {
    opacity: 1;
    transform: translateY(0px);
  }
`;

export const Container = styled.div`
  position: fixed;
  z-index: 1000;
  bottom: 48px;
  left: 50%;
  transform: translateX(-50%);
`;

export const Toast = styled.div`
  padding: 16px 32px;
  color: #fff;
  border-radius: 8px;
  box-shadow: 0px 20px 20px -16px rgba(0, 0, 0, 0.25);
  margin-bottom: 16px;
  cursor: pointer;
  animation: ${messageIn} 0.3s ease-in-out;

  /* Aplica a cor de fundo com base no tipo da mensagem */
  background: ${({ type }) => (type === 'danger' ? '#FC5050' : '#51CA73')};
`;
