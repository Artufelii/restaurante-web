import mongoose from 'mongoose'
const { Schema } = mongoose

const mealSchema = new Schema({
  meal_name: { type: String },
  meal_price: { type: Number },
  meal_type: { type: String },
  meal_desc: { type: String }
})

const Meals = mongoose.models.Meal || mongoose.model('Meal', mealSchema)

export default Meals
