import io from 'socket.io-client'

export const useSocket = () => {
  fetch('http://192.168.1.82:3000/api/socket')
  const socket = io()

  socket.on('connect', () => {
    console.log('connected')
  })

  return {
    socket
  }
}
