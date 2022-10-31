import io from 'socket.io-client'

export const useSocket = () => {
  fetch('http://192.168.100.139:3000/api/socket')
  const socket = io()

  socket.on('connect', () => {
    console.log('connected')
  })

  return {
    socket
  }
}
