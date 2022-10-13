import { mongoConnect } from "../../../config/db";
import Orders from "../../../models/Orders";

export default async function handler(req, res) {
  await mongoConnect()
  switch (req.method) {
    case 'GET':
      const orders = await Orders.find() 

      res
        .status(200)
        .send({orders})

    case 'POST':
      const { mesa, personas, obs, pedido } = req.body

      const newOrder = await Orders.create({
        mesa,
        personas,
        obs,
        pedido
      })
      
      res
        .status(201)
        .send({newOrder})
  }
}
