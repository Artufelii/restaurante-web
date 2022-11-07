import { useMemo } from 'react'
import io from 'socket.io-client'

export const useSocket = () => {
  //const path = `${process.env.NEXT_PUBLIC_HOST}/api/socket`
  //const socket = useMemo(() => io.connect(path, {
    //transports: ['websocket']
  //}), [path])
  fetch(`${process.env.NEXT_PUBLIC_HOST}/api/socket`)
  const socket = io()

  return {socket}
}
