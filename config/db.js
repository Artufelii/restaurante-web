import mongoose from 'mongoose'
import { createPool } from 'mysql2/promise'

const MONGO_URI = process.env.MONGO_URI
const mongoConnect = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      bufferCommands: false,
    })
    console.log('Database online')
  } catch (e) {
    console.log(e)
    process.exit(1)
  }
}

const pool = createPool({
  host: 'localhost',
  user: 'artufelii',
  password: 'Diana2709!',
  database: 'el_rincon',
})

export { pool, mongoConnect }
