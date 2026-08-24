import {createContext, useEffect, useState} from "react";
import {initSocket} from "../hooks/useSocket";

export const SocketContext = createContext()

export const SocketProvider = ({ children }) => {
  const [mesaToUpdate, setMesaToUpdate] = useState({});
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    initSocket().then(setSocket)
  }, []);

  return (
    <SocketContext.Provider value={{ socket, mesaToUpdate, setMesaToUpdate }}>
      { children }
    </SocketContext.Provider>
  )
}
