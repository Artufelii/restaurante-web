import {faCheck} from "@fortawesome/free-solid-svg-icons"
import {useContext, useEffect, useState} from "react";
import {InfoCard, Layout, Button} from "../components"
import {SocketContext} from "../context/SocketContext";
import styles from '../styles/Ordenes.module.css'

const Ordenes = () => {
  const { socket } = useContext(SocketContext)

  const [ordenes, setOrdenes] = useState([]);
  useEffect(() => {
    fetch('http://localhost:3000/api/orders')
      .then(res => res.json())
      .then(ordenes => {
        setOrdenes(ordenes.filter(orden => orden.completed === false))
      })

    socket.on('order-created', ({ ordenes }) => {
      if (ordenes) {
        setOrdenes(ordenes.filter(orden => orden.completed === false))
      }
    })
  }, [ socket ])

  const onClick = (meal) => {
    const filter = ordenes.filter(orden => orden.mesa !== meal.mesa)
    setOrdenes(filter)
    fetch('http://localhost:3000/api/orders', {
      method: 'PUT',
      body: JSON.stringify(meal),
      headers: {
        'Content-Type': 'application/json'
      }
    })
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
                {orden.pedido.map(platillo => 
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
