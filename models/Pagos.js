import mongoose from 'mongoose'
const { Schema } = mongoose

const paymentSchema = new Schema({
  mesa: String,
  pedido: Array,
  status: String,
  date: Date,
  amount: Number,
  method: String,
  details: {
    cash: Number,
    card: Number
  },
}) 

const Payments = mongoose.models.Payment || mongoose.model('Payment', paymentSchema)

export default Payments
