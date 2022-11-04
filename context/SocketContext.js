import {createContext, useState} from "react";
import {useSocket} from "../hooks/useSocket";

export const SocketContext = createContext()

export const SocketProvider = ({ children }) => {
  const [mesaToUpdate, setMesaToUpdate] = useState({});
  const { socket } = useSocket()

  return (
    <SocketContext.Provider value={{ socket, mesaToUpdate, setMesaToUpdate }}>
      { children }
    </SocketContext.Provider>
  )
}
