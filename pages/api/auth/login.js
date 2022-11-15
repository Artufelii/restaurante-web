import { mongoConnect } from "../../../config/db";
import Users from "../../../models/Users";

export default async function handler(req, res) {
  const { _id, name, username, password, role } = req.body
  await mongoConnect()
  switch (req.method) {
    case 'GET':
      const orders = await Meals.find() 

      res
        .status(200)
        .send(orders)
    break;

    case 'POST':

      await Meals.create({
        meal_name,
        meal_price,
        meal_type,
        meal_desc,
      })
      
      res
        .status(201)
        .send({msg: 'Meal creada con exito'})
    break;

    case 'PUT':
      await Meals.findByIdAndUpdate(_id, {
        meal_name,
        meal_price,
        meal_type,
        meal_desc,
      })

      res
        .status(201)
        .send({msg: 'Meal actualizada con exito'})
    break;

    case 'DELETE':
      await Meals.findByIdAndDelete(_id)
      res
        .status(201)
        .send({msg: 'Meal actualizada con exito'})
  }
}
