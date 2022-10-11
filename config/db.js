import { createPool } from 'mysql2/promise'

const pool = createPool({
  host: 'localhost',
  user: 'artufelii',
  password: 'Diana2709!',
  database: 'el_rincon',
})

export { pool }
