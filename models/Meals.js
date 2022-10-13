import mongoose from 'mongoose'
const Schema = mongoose.Schema

const Meals = mongoose.model('Meal', new Schema({
  meal_name: { type: String },
  meal_price: { type: Number },
  meal_type: { type: String },
  meal_desc: { type: String }
}))

export default Meals
