import mongoose from 'mongoose'
const { Schema } = mongoose

const userSchema = new Schema({
  name: { type: String },
  username: { type: String },
  password: { type: String },
  role: { type: String }
})

const Users = mongoose.models.User || mongoose.model('User', userSchema)

export default Users
