import Payments from "../../../models/Pagos";
import { withAuth } from "../../../middleware/auth";

const handler = async (req, res) => {
  const { _id, mesa, personas, obs, pedido } = req.body
  switch (req.method) {
    case 'GET':
      const orders = await Payments.find() 

      res
        .status(200)
        .send(orders)
    break;

    case 'POST':

      await Payments.create({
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
      await Payments.findByIdAndUpdate(_id, {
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
      await Payments.findByIdAndDelete(_id)
      res
        .status(201)
        .send({msg: 'Pago eliminado con exito'})
  }
}

export default withAuth(handler)

