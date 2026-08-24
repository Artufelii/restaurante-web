import mongoose from 'mongoose'
const { Schema } = mongoose

const userSchema = new Schema({
  name: { type: String },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String }
})

const Users = mongoose.models.User || mongoose.model('User', userSchema)

export default Users
