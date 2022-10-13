import mongoose from 'mongoose'
const Schema = mongoose.Schema

const Orders = mongoose.model('Order', new Schema({
  mesa: String,
  personas: String,
  obs: String, 
  pedido: Array
}))

export default Orders
