import mongoose from 'mongoose'
const { Schema } = mongoose

const orderSchema = new Schema({
  mesa: String,
  personas: String,
  obs: String, 
  pedido: Array,
  completed: Boolean,
})

const Orders = mongoose.models.Order || mongoose.model('Order', orderSchema)

export default Orders
