import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'
import { mongoConnect } from '../../config/db'
import Orders from '../../models/Orders'
import Meals from '../../models/Meals'
import Payments from '../../models/Pagos'

const SocketHandler = async (req, res) => {
  await mongoConnect()

  if (res.socket.server.io) {
    console.log('Socket already online')
    res.end()
    return
  }

  const io = new Server(res.socket.server)
  res.socket.server.io = io

  // Autenticación obligatoria: cada cliente debe conectar enviando
  // un JWT válido en socket.handshake.auth.token
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token?.replace('Bearer ', '')
      socket.user = jwt.verify(token, process.env.JWT_SECRET)
      next()
    } catch (e) {
      next(new Error('No autorizado'))
    }
  })

  io.on('connection', socket => {
    // El menú solo se envía al socket que se conecta,
    // no a todos los clientes conectados
    const fetchMeals = async () => {
      try {
        const menu = await Meals.find()
        socket.emit('loading-meals', menu)
      } catch (e) {
        console.error('fetchMeals:', e.message)
      }
    }
    fetchMeals()

    socket.on('fetch-meals', async () => {
      try {
        const menu = await Meals.find()
        io.emit('loading-meals', menu)
      } catch (e) {
        console.error('fetch-meals:', e.message)
      }
    })

    socket.on('create-order', async (orden) => {
      try {
        const order = {
          ...orden,
          completed: false
        }
        const newOrder = new Orders(order)
        const savedOrder = await newOrder.save()
        io.emit('order-created', savedOrder)
      } catch (e) {
        console.error('create-order:', e.message)
      }
    })

    socket.on('fetch-orders', async () => {
      try {
        const orders = await Orders.find()
        io.emit('loading-orders', orders)
      } catch (e) {
        console.error('fetch-orders:', e.message)
      }
    })

    // _id es inmutable en MongoDB: no puede ir dentro del update.
    // {new: true} para emitir el documento ya actualizado.
    socket.on('update-order', async (meal) => {
      try {
        const { _id, ...update } = meal
        const updatedOrder = await Orders.findByIdAndUpdate(_id, update, { new: true })
        io.emit('order-updated', updatedOrder)
      } catch (e) {
        console.error('update-order:', e.message)
      }
    })

    socket.on('delete-order', async (mesa) => {
      try {
        const deletedOrder = await Orders.findByIdAndDelete(mesa._id)
        io.emit('order-deleted', deletedOrder)
      } catch (e) {
        console.error('delete-order:', e.message)
      }
    })

    // Cerrar cuenta: borra la orden y crea su pago pendiente en un solo
    // evento para no dejar estados inconsistentes si falla uno de los dos.
    socket.on('close-order', async (mesa) => {
      try {
        const deletedOrder = await Orders.findByIdAndDelete(mesa._id)
        if (!deletedOrder) return

        const payment = {
          mesa: deletedOrder.mesa,
          pedido: deletedOrder.pedido,
          status: 'pending',
          date: new Date(),
          amount: 0,
          method: '',
          cash: 0,
          card: 0
        }
        const savedPayment = await Payments.create(payment)

        io.emit('order-deleted', deletedOrder)
        io.emit('payment-created', savedPayment)
      } catch (e) {
        console.error('close-order:', e.message)
      }
    })

    socket.on('fetch-payments', async () => {
      try {
        const payments = await Payments.find()
        io.emit('loading-payments', payments)
      } catch (e) {
        console.error('fetch-payments:', e.message)
      }
    })

    socket.on('create-payment', async (paymentData) => {
      try {
        const payment = {
          mesa: paymentData.mesa,
          pedido: paymentData.pedido,
          status: paymentData.status || 'pending',
          date: paymentData.date || new Date(),
          amount: paymentData.amount ?? 0,
          method: paymentData.method || '',
          cash: paymentData.cash ?? 0,
          card: paymentData.card ?? 0
        }
        const savedPayment = await Payments.create(payment)
        io.emit('payment-created', savedPayment)
      } catch (e) {
        console.error('create-payment:', e.message)
      }
    })

    socket.on('update-payment', async (update) => {
      try {
        const { _id, ...changes } = update
        const updatedPayment = await Payments.findByIdAndUpdate(_id, changes, { new: true })
        io.emit('payment-updated', updatedPayment)
      } catch (e) {
        console.error('update-payment:', e.message)
      }
    })
  })

  res.end()
}

export default SocketHandler
