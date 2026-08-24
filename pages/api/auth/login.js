import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { mongoConnect } from "../../../config/db";
import Users from "../../../models/Users";

export default async function handler(req, res) {
  const { username, password } = req.body
  await mongoConnect()
  switch (req.method) {
    case 'POST': 
      const response = await Users.findOne({username})
      if (!response) {
        res
          .status(404)
          .send({msg: 'Usuario o contraseña incorrecto'})
        return
      }

      const match = await bcrypt.compare(password, response.password)
      if (!match) {
        res
          .status(404)
          .send({msg: 'Usuario o contraseña incorrecto'})
        return
      }

      const token = jwt.sign({
          name: response.name, 
          username: response.username, 
          role: response.role
        }, 
        process.env.JWT_SECRET,
        {expiresIn: '9h'}
      )

      res
        .status(200)
        .send({token})
  }
}
