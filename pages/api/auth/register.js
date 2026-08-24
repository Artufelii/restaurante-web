import bcrypt from 'bcrypt'
import Users from "../../../models/Users";
import { withAuth } from "../../../middleware/auth";

const handler = async (req, res) => {
  const { _id, name, username, password, role } = req.body
  switch (req.method) {
    case 'POST':
      if (!username || !password) {
        res
          .status(400)
          .send({msg: 'Usuario y contraseña son obligatorios'})
        return
      }

      // El login se hace por username, así que el duplicado se valida
      // por username (antes se validaba por name y permitía usernames repetidos)
      const existingUser = await Users.findOne({username})
      if (existingUser) {
        res
          .status(409)
          .send({msg: 'Usuario ya registrado'})
        return
      }

      const hash = bcrypt.hashSync(password, 10)
      await Users.create({
        name,
        username,
        password: hash,
        role,
      })
      
      res
        .status(201)
        .send({msg: 'Usuario creado con exito'})
    break;

    case 'PUT': {
      // Nunca guardar la contraseña en texto plano: si viene vacía,
      // no se toca; si viene con valor, se hashea.
      const update = {
        name,
        username,
        role,
      }
      if (password) {
        update.password = bcrypt.hashSync(password, 10)
      }

      await Users.findByIdAndUpdate(_id, update)

      res
        .status(201)
        .send({msg: 'Usuario actualizado con exito'})
    }
    break;

    case 'DELETE':
      await Users.findByIdAndDelete(_id)
      res
        .status(201)
        .send({msg: 'Usuario eliminado'})
  }
}

export default withAuth(handler, ['admin'])
