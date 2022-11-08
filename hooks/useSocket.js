import io from 'socket.io-client'

export const useSocket = () => {
  const path = process.env.NEXT_PUBLIC_HOST
  const socket = io.connect(path, {
      transports: ['websocket']
    })
  //fetch(path, {
    //mode: 'no-cors',
    //headers: {
      //'Access-Control-Allow-Origin': '*',
    //}
  //})
  //const socket = io()

  return {socket}
}
