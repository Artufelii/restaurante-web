import { Server } from 'socket.io'
import {mongoConnect} from '../../config/db'
import Orders from '../../models/Orders'

const SocketHandler = async (req, res) => {
  await mongoConnect()
  if (res.socket.server.io) {
    console.log('Socket already online')
  } else {
    const io = new Server(res.socket.server)
    res.socket.server.io = io

    io.on('connection', socket => {
      socket.on('create-order', () => {
        Orders.find({}, (err, ordenes) => {
          io.emit('order-created', { ordenes })
        })
      })
    })
  }
  res.end()
}

export default SocketHandler
