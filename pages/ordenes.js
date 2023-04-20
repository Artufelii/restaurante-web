import {faCheck} from "@fortawesome/free-solid-svg-icons"
import {useRouter} from "next/router";
import {useContext, useEffect, useState} from "react";
import {InfoCard, Layout, Button} from "../components"
import {SocketContext} from "../context/SocketContext";
import {verifyToken} from "../helpers";
import styles from '../styles/Ordenes.module.css'

const Ordenes = () => {
  const { socket } = useContext(SocketContext)
  const router = useRouter()
  const [ordenes, setOrdenes] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      localStorage.clear()
      router.push('/')
      return
    }

    if (decoded.role !== 'admin' && decoded.role !== 'servicio' && decoded.role !== 'cocina') {
      router.push('/')
    }
  }, [])

  useEffect(() => {
    socket.emit('fetch-orders')
  }, [])

  useEffect(() => {
      socket.on('loading-orders', orders => {
        setOrdenes(orders.filter(order => order.completed === false))
      })
  }, [socket])

  useEffect(() => {
    socket.on('order-created', (savedOrder) => {
      socket.emit('fetch-orders')
    })
  }, [socket])

  useEffect(() => {
    socket.on('order-updated', (updatedOrder) => {
      console.log(updatedOrder)
      socket.emit('fetch-orders')
    })
  }, [socket])

  const onClick = (meal) => {
    const update = {
      ...meal,
      pedido: meal.pedido.map(platillo => ({ ...platillo, status: 'completed' })),
      completed: true
    }
    socket.emit('update-order', update)
  }

  return(
    <Layout>
      <div className={styles.ordenes}>
        {ordenes.map(orden => 
          <InfoCard key={orden._id}>
            <h3>Mesa {orden.mesa}</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Cantidad</th>
                  <th>Platillo</th>
                </tr>
              </thead>
              <tbody>
                {orden.pedido.filter(platillo => platillo.status === 'pending').map(platillo => 
                  <tr key={platillo._id}>
                    <td>{platillo.cantidad}</td>
                    <td style={{ textAlign: 'left' }}>{platillo.meal_name}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <p><strong>Nota:</strong> {orden.obs}</p>
            <Button text='Completado' icon={faCheck} onClick={onClick} parameters={orden}/>
          </InfoCard>
        )

        }
      </div>
    </Layout>
  )
}

export default Ordenes
