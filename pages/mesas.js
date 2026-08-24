import {useContext, useEffect, useState} from 'react'
import { useRouter } from 'next/router'
import {faMoneyCheckDollar, faPenSquare, faCircleXmark, faCircleCheck} from "@fortawesome/free-solid-svg-icons"
import {Button, InfoCard, Layout, CustomModal} from "../components"
import {SocketContext} from "../context/SocketContext"
import styles from '../styles/Mesas.module.css'
import {verifyToken} from '../helpers'

const Mesas = () => {
  const { socket, setMesaToUpdate } = useContext(SocketContext)
  const router = useRouter()
  const [mesas, setMesas] = useState([]);
  const [mesaToClose, setMesaToClose] = useState({});
  const [open, setOpen] = useState(false);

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
    if (!socket) return
    const onLoading = orders => setMesas(orders)
    const refetch = () => socket.emit('fetch-orders')

    socket.on('loading-orders', onLoading)
    socket.on('order-created', refetch)
    socket.on('order-deleted', refetch)
    socket.emit('fetch-orders')

    // Sin el cleanup, los listeners se acumulan en cada navegación
    return () => {
      socket.off('loading-orders', onLoading)
      socket.off('order-created', refetch)
      socket.off('order-deleted', refetch)
    }
  }, [socket])
  
  const handleClose = (mesa=null) => {
    if (mesa) {
      setMesaToClose(mesa)
    }
    setOpen(!open)
  } 

  const editarOrden = (mesa) => {
    setMesaToUpdate(mesa)
    router.push('/')
  }
  
  const cerrarOrden = (mesa) => {
    setOpen(false)
    // Un solo evento en el servidor: borra la orden y crea el pago pendiente
    // de forma consistente (antes eran dos eventos independientes)
    socket.emit('close-order', mesa)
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
                  onClick={handleClose}
                  parameters={mesa}
                />
              </div>
            </div>
          </InfoCard>
        )}
        <CustomModal state={open} handleClose={handleClose}>
          <div style={{color:'#000'}}>
            ¿Estas seguro que quieres cerrar la cuenta de la mesa {mesaToClose.mesa}?
            <div style={{ display: 'flex', justifyContent: 'stretch' }}>
              <div style={{ margin: '10px 5px', width: '100%' }}>
                <Button 
                  text='Cancelar'
                  icon={faCircleXmark}
                  onClick={handleClose}
                  parameters={null}
                />
              </div>
              <div style={{ margin: '10px 5px', width: '100%' }}>
                <Button 
                  text='Aceptar'
                  icon={faCircleCheck}
                  onClick={cerrarOrden}
                  parameters={mesaToClose}
                />
              </div>
            </div>
          </div>
        </CustomModal>
      </div>
    </Layout>
  )
}

export default Mesas
