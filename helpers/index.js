import jwt from 'jsonwebtoken'

// Verificación SOLO en el cliente (sin secreto): decodifica el payload
// y comprueba la expiración. La validación criptográfica real se hace
// en el servidor (middleware/auth.js).
export const verifyToken = (token) => {
  try {
    const decoded = jwt.decode(token)
    if (!decoded) {
      return false
    }
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      return false
    }
    return decoded
  } catch (e) {
    return false
  }
}

export const getPayments = async () => {
  const token = localStorage.getItem('token')
  const response = await fetch('/api/payments', {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  })
  if (!response.ok) {
    return []
  }
  const payments = await response.json()

  return payments
}

export const compare = (a, b) => {
  if (a.meal_name < b.meal_name) {
    return -1
  }

  if (a.meal_name > b.meal_name) {
    return 1
  }

  return 0
}
