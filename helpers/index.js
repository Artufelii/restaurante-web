import jwt from 'jsonwebtoken'

export const verifyToken = (token) => {
  const decoded = jwt.verify(token, 'Misuperultrasecreto')

  return decoded
}

export const getPayments = async () => {
  const response = await fetch('/api/payments')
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
