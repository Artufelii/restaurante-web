import {createContext, useEffect, useState} from "react";
import {initSocket} from "../hooks/useSocket";

export const SocketContext = createContext()

export const SocketProvider = ({ children }) => {
  const [mesaToUpdate, setMesaToUpdate] = useState({});
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    initSocket().then(instance => {
      if (!instance) return

      instance.on('connect_error', err => {
        if (/autorizado/i.test(err.message) && window.location.pathname !== '/login') {
          localStorage.removeItem('token')
          window.location.replace('/login')
        }
      })

      setSocket(instance)
    })
  }, []);

  return (
    <SocketContext.Provider value={{ socket, mesaToUpdate, setMesaToUpdate }}>
      { children }
    </SocketContext.Provider>
  )
}
