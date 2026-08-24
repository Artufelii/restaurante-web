import jwt from 'jsonwebtoken'
import { mongoConnect } from '../config/db'

// Envuelve un handler de API exigiendo un JWT válido en el header
// `Authorization: Bearer <token>`. Si se pasan roles, además exige
// que el rol del usuario esté incluido.
//
//   export default withAuth(handler)              // cualquier usuario autenticado
//   export default withAuth(handler, ['admin'])   // solo admin
export const withAuth = (handler, roles = []) => async (req, res) => {
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) {
    return res.status(401).send({ msg: 'No autorizado: falta el token' })
  }

  let user
  try {
    user = jwt.verify(token, process.env.JWT_SECRET)
  } catch (e) {
    return res.status(401).send({ msg: 'Token inválido o expirado' })
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    return res.status(403).send({ msg: 'No tienes permisos para esta acción' })
  }

  req.user = user

  await mongoConnect()

  return handler(req, res)
}
