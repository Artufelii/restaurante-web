import Meals from '../../../models/Meals'
import { withAuth } from '../../../middleware/auth'

const handler = async (req, res) => {
  const { id } = req.query

  switch (req.method) {
    case 'GET':
      const meal = await Meals.find({_id: id})
      res
        .status(200)
        .json(meal)
      break;
  }
}

export default withAuth(handler)
