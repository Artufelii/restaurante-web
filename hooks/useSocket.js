import io from 'socket.io-client'

// Singleton a nivel de módulo: evita crear una conexión nueva por cada
// render (y fugas con StrictMode, que ejecuta los renders dos veces).
let socketInstance = null

export const initSocket = () => {
  if (typeof window === 'undefined') {
    return Promise.resolve(null)
  }

  if (socketInstance) {
    return Promise.resolve(socketInstance)
  }

  const token = localStorage.getItem('token')
  if (!token) {
    return Promise.resolve(null)
  }

  // El servidor de sockets vive en el mismo origen que Next.js.
  // Se puede sobreescribir con NEXT_PUBLIC_SOCKET_HOST si cambia.
  const path = process.env.NEXT_PUBLIC_SOCKET_HOST || window.location.origin

  // Bootstrap obligatorio: el Server de socket.io se adjunta al HTTP de
  // Next solo cuando esta ruta se ejecuta al menos una vez. Se espera su
  // respuesta antes de conectar: si se conecta en paralelo, el primer
  // intento queda colgado sin error y socket.io no reintenta.
  return fetch(`${path}/api/socket`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  })
    .catch(() => {})
    .then(() => {
      socketInstance = io.connect(path, {
        transports: ['websocket'],
        auth: { token }
      })
      return socketInstance
    })
}
