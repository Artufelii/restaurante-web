import bcrypt from 'bcrypt'
import { mongoConnect } from "../../../config/db";
import Users from "../../../models/Users";

export default async function handler(req, res) {
  const { _id, name, username, password, role } = req.body
  await mongoConnect()
  switch (req.method) {
    case 'POST':
      const user = await Users.find({name})
      if (user.length > 0) {
        res
          .status(404)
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

    case 'PUT':
      await Users.findByIdAndUpdate(_id, {
        name,
        username,
        password,
        role,
      })

      res
        .status(201)
        .send({msg: 'Usuario actualizado con exito'})
    break;

    case 'DELETE':
      await Users.findByIdAndDelete(_id)
      res
        .status(201)
        .send({msg: 'Usuario eliminado'})
  }
}
