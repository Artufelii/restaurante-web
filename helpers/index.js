import jwt from 'jsonwebtoken'

export const verifyToken = (token) => {
  let decoded
  try {
    decoded = jwt.verify(token, 'Misuperultrasecreto')
  } catch (e) {
    decoded = false
  }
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
