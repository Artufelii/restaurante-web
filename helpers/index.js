import jwt from 'jsonwebtoken'

export const verifyToken = (token) => {
  const decoded = jwt.verify(token, 'Misuperultrasecreto')

  return decoded
}
