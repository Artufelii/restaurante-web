import mongoose from 'mongoose'
import { createPool } from 'mysql2/promise'

const MONGO_URI = process.env.MONGO_URI
const mongoConnect = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useUnifiedTopolgy: true,
      bufferCommands: false,
      bufferMaxEntries: 0,
      useFindAndModify: false,
      useCreateIndex: true
    })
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
