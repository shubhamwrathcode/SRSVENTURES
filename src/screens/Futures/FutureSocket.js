import { createContext, useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client';

export const FutureSocketContext = createContext();

const FutureSocketContextProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;

  const connectSocket = () => {
    const newSocket = io(`https://backend.gatbits.com`, {
      transports: ['websocket'],
      upgrade: false,
      rejectUnauthorized: false,
      reconnection: false, // we handle reconnection manually
    });

    newSocket.on('connect', () => {
      console.log('✅ Socket connected');
      reconnectAttempts.current = 0;
    });

    newSocket.on('disconnect', (reason) => {
      console.warn('🔌 Socket disconnected:', reason);
      attemptReconnect();
    });

    setSocket(newSocket);
    return newSocket;
  };

  const attemptReconnect = () => {
    if (reconnectAttempts.current >= maxReconnectAttempts) {
      console.warn('❌ Max reconnection attempts reached.');
      return;
    }

    const delay = Math.min(2000 * reconnectAttempts.current, 10000); // exponential backoff
    reconnectAttempts.current += 1;

    console.log(`🔁 Reconnecting in ${delay / 1000}s...`);
    setTimeout(() => {
      const reconnectedSocket = connectSocket();
      setSocket(reconnectedSocket);
    }, delay);
  };

  useEffect(() => {
    const activeSocket = connectSocket();

  

    return () => {
      activeSocket.disconnect();
    };
  }, []);

 
  return (
    <FutureSocketContext.Provider value={{ socket }}>
      {children}
    </FutureSocketContext.Provider>
  );
};

export default FutureSocketContextProvider;
