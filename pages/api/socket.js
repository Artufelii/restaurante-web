import { Server } from 'socket.io'
import {mongoConnect} from '../../config/db'
import Orders from '../../models/Orders'
import Meals from '../../models/Meals'
import Payments from '../../models/Pagos'

const SocketHandler = async (req, res) => {
  await mongoConnect()
  if (res.socket.server.io) {
    console.log('Socket already online')
  } else {
    const io = new Server(res.socket.server)
    res.socket.server.io = io

    io.on('connection', socket => {
      const fetchMeals = async () => {
        const menu = await Meals.find()
        io.emit('loading-meals', menu)
      }
      fetchMeals()

      socket.on('create-order', async (orden) => {
        const order = {
          ...orden,
          completed: false
        }
        const newOrder = new Orders(order)
        const savedOrder = await newOrder.save()
        io.emit('order-created', savedOrder)
      })

      socket.on('fetch-orders', async () =>{
        const orders = await Orders.find()
        io.emit('loading-orders', orders)
      })

      socket.on('update-order', async (meal) =>{
        const updatedOrder = await Orders.findByIdAndUpdate(meal._id, {
          ...meal,
          completed: !meal.completed 
        })
        io.emit('order-updated', updatedOrder)
      })

      socket.on('delete-order', async (mesa) =>{
        const deletedOrder = await Orders.findByIdAndDelete(mesa._id)
        io.emit('order-deleted', deletedOrder)
      })

      socket.on('fetch-payments', async () => {
        const payments = await Payments.find()
        io.emit('loading-payments', payments)
      })

      socket.on('create-payment', async (mesa) => {
        const payment = {
          mesa: mesa.mesa,
          pedido: mesa.pedido,
          status: 'pending',
          date: new Date(),
          amount: 0,
          method: '',
          cash: 0,
          card: 0
        }
        const newPayment = new Payments(payment)
        const savedPayment = await newPayment.save()
        io.emit('payment-created', savedPayment)
      })

      socket.on('update-payment',async (update) => {
        console.log(update)
        const updatePayment = await Payments.findByIdAndUpdate(update._id, update)
        io.emit('payment-updated', updatePayment)
      })
    })
  }
  res.end()
}

export default SocketHandler
