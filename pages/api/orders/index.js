import Orders from "../../../models/Orders";
import { withAuth } from "../../../middleware/auth";

const handler = async (req, res) => {
  const { _id, mesa, personas, obs, pedido } = req.body
  switch (req.method) {
    case 'GET':
      const orders = await Orders.find() 

      res
        .status(200)
        .send(orders)
    break;

    case 'POST':

      await Orders.create({
        mesa,
        personas,
        obs,
        pedido,
        completed: false
      })
      
      res
        .status(201)
        .send({msg: 'Orden creada con exito'})
    break;

    case 'PUT':
      await Orders.findByIdAndUpdate(_id, {
        mesa,
        personas,
        obs,
        pedido,
        completed: true 
      })

      res
        .status(201)
        .send({msg: 'Orden actualizada con exito'})
    break;

    case 'DELETE':
      await Orders.findByIdAndDelete(_id)
      res
        .status(201)
        .send({msg: 'Orden actualizada con exito'})
  }
}

export default withAuth(handler)

