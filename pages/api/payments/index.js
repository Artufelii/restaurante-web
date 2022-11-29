import { mongoConnect } from "../../../config/db";
import Payments from "../../../models/Pagos";

export default async function handler(req, res) {
  const { _id, mesa, personas, obs, pedido } = req.body
  await mongoConnect()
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
        .send({msg: 'Orden actualizada con exito'})
  }
}

