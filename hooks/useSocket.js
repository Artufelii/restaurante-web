import io from 'socket.io-client'

export const useSocket = () => {
  fetch(`${process.env.NEXT_PUBLIC_HOST}/api/socket`)
  const socket = io()

  socket.on('connect', () => {
    console.log('connected')
  })

  return {
    socket
  }
}
