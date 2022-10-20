import { useEffect } from 'react'
import io from 'socket.io-client'

export const useSocket = () => {
  //const socket = io.connect('http://localhost:3000/api/socket', {
    //transports: ['websocket']
  //})
  fetch('http://localhost:3000/api/socket')
  const socket = io()

  socket.on('connect', () => {
    console.log('connected')
  })

  return {
    socket
  }
}
