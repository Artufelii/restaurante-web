//import { useMemo } from 'react'
import io from 'socket.io-client'

export const useSocket = () => {
  //const path = `${process.env.NEXT_PUBLIC_HOST}/api/socket`
  //const socket = useMemo(() => io.connect(path, {
    //transports: ['websocket']
  //}), [path])
  const url = process.env.NEXT_PUBLIC_HOST
  fetch(url, {
    mode: 'no-cors',
    headers: {
      'Access-Control-Allow-Origin': '*',
    }
  })
  const socket = io()

  return {socket}
}
