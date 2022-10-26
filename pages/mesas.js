import {faMoneyCheckDollar, faPenSquare} from "@fortawesome/free-solid-svg-icons"
import {useContext, useEffect, useState} from "react";
import {Button, InfoCard, Layout, Modal, Nota} from "../components"
import {SocketContext} from "../context/SocketContext";
import styles from '../styles/Mesas.module.css'

const Mesas = () => {
  const { socket } = useContext(SocketContext)
  const [mesas, setMesas] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    socket.emit('fetch-orders')
  }, [])

  useEffect(() => {
      socket.on('loading-orders', orders => {
        setMesas(orders)
      })
  }, [socket])

  useEffect(() => {
    socket.on('order-created', (savedOrder) => {
      console.log(savedOrder)
      socket.emit('fetch-orders')
    })
  }, [socket])

  useEffect(() => {
    socket.on('order-deleted', (deletedOrder) => {
      socket.emit('fetch-orders')
    })
  }, [socket])
  
  const handleClose = () => setOpen(false)
  const editarOrden = (mesa) => {
    setOpen(true)
  }
  
  const cerrarOrden = (mesa) => {
    socket.emit('delete-order', mesa)
    socket.emit('create-payment', mesa)
  }

  return(
    <Layout>
      <div className={styles.mesas}>
        {mesas.map(mesa => 
          <InfoCard key={mesa._id}>
            <h3>Mesa {mesa.mesa}</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Cantidad</th>
                  <th>Platillo</th>
                </tr>
              </thead>
              <tbody>
                {mesa.pedido.map(platillo => 
                  <tr key={platillo._id}>
                    <td>{platillo.cantidad}</td>
                    <td style={{ textAlign: 'left' }}>{platillo.meal_name}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className={styles.buttonContainer}>
              <div style={{margin: '0 5px', width: '50%'}}>
                <Button
                  text='Agregar'
                  icon={faPenSquare}
                  onClick={editarOrden}
                  parameters={mesa}
                />
              </div>
              <div style={{margin: '0 5px', width: '50%'}}>
                <Button
                  text='Cerrar Cuenta'
                  icon={faMoneyCheckDollar}
                  onClick={cerrarOrden}
                  parameters={mesa}
                />
              </div>
            </div>
            <Modal state={open} handleClose={handleClose}>
              <Nota nota={mesa.pedido} />
            </Modal>
          </InfoCard>
        )}
      </div>
    </Layout>
  )
}

export default Mesas
