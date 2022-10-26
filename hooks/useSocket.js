import io from 'socket.io-client'

export const useSocket = () => {
  fetch('/api/socket')
  const socket = io()

  socket.on('connect', () => {
    console.log('connected')
  })

  return {
    socket
  }
}
