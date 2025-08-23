import React, { useState, useEffect } from 'react';
import { toastEventManager } from '../../utils/toast';
import { Container, Toast } from './styles';

export default function ToastContainer() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    function handleAddToast({ type, text, duration }) {
      const id = Math.random();
      setMessages((prevState) => [
        ...prevState,
        {
          id, type, text, duration,
        },
      ]);

      setTimeout(() => {
        setMessages((prevState) => prevState.filter(
          (message) => message.id !== id,
        ));
      }, duration || 5000); // 5 segundos por padrão
    }

    toastEventManager.on('addtoast', handleAddToast);

    // Não se esqueça de remover o listener quando o componente for desmontado
    return () => {
      // toastEventManager.removeListener('addtoast', handleAddToast);
    };
  }, []);

  return (
    <Container>
      {messages.map((message) => (
        <Toast key={message.id} type={message.type}>
          {message.type === 'danger' && '✖ '}
          {message.type === 'success' && '✔ '}
          {message.text}
        </Toast>
      ))}
    </Container>
  );
}
