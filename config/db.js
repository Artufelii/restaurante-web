import mongoose from 'mongoose'

const MONGO_URI = process.env.MONGO_URI

// Caché de la conexión a nivel global para no reconectar en cada
// invocación (en dev el módulo se recarga con cada hot-reload).
const cached = global.mongooseCache || { conn: null, promise: null }
global.mongooseCache = cached

const mongoConnect = async () => {
  if (cached.conn) {
    return cached.conn
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URI, {
      bufferCommands: false,
    })
  }

  try {
    cached.conn = await cached.promise
    console.log('Database online')
  } catch (e) {
    // No hacemos process.exit: mataría todo el servidor ante un fallo
    // transitorio. Permitimos que el siguiente intento reconecte.
    cached.promise = null
    throw e
  }

  return cached.conn
}

export { mongoConnect }
