import React, { createContext, useEffect, useRef } from "react";
import io from "socket.io-client";
import { useDispatch } from "react-redux";
import {
  setCoinData,
  setRandom,
  setSocket,
  setSocketLoading,
} from "./slices/homeSlice";
import { BASE_URL } from "./helper/Constants";

export const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const socketRef = useRef(null);
  const intervalRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    // ✅ connect socket (use correct IP instead of localhost if on device)
    socketRef.current = io(BASE_URL, {
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 5,
      timeout: 5000,
    });

    // ✅ Connection success
    socketRef.current.on("connect", () => {
      console.log("✅ Connected to socket server:", socketRef.current.id);
      dispatch(setSocket(socketRef.current)); // ✅ fixed
      dispatch(setRandom(Math.random()));
    });

    // ❌ Connection error
    socketRef.current.on("connect_error", (err) => {
      console.log("❌ Socket connection error:", err.message);
    });

    // ✅ Listen for messages and save to Redux
    socketRef.current.on("message", (res) => {
      dispatch(setCoinData(res));
      dispatch(setSocketLoading(false));
    });

    // ✅ Start with 3 sec emit
    startEmit(3000);

    return () => {
      clearInterval(intervalRef.current);
      socketRef.current?.disconnect();
    };
  }, [dispatch]);

  const startEmit = (delay, payload) => {
    console.log(payload,"payload");
    
    clearInterval(intervalRef.current); // clear old interval
    intervalRef.current = setInterval(() => {
      socketRef.current?.emit(
        "message",
        payload ? payload : { message: "market" }
      );
      // console.log("🔄 Emit @", delay, "ms");
    }, delay);
  };

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, startEmit }}>
      {children}
    </SocketContext.Provider>
  );
};
