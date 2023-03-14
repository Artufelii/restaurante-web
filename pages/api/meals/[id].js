import { mongoConnect } from '../../../config/db'
import Meals from '../../../models/Meals'

export default async function handler(req, res) {
  const { id } = req.query

  await mongoConnect()
  switch (req.method) {
    case 'GET':
      const meal = await Meals.find({_id: id})
      res
        .status(200)
        .json(meal)
      break;
  }
}
