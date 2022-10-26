import {useContext, useEffect, useRef, useState} from "react"
import {faMoneyBill, faMoneyBills} from "@fortawesome/free-solid-svg-icons"
import {Button, InfoCard, Layout, Modal} from "../components"
import styles from '../styles/Tiket.module.css'
import {SocketContext} from "../context/SocketContext"
import {useReactToPrint} from "react-to-print"
import Tiket from "../components/Tiket"

const Caja = () => {
  const { socket } = useContext(SocketContext)
  const [payments, setPayments] = useState([])
  const [ticket, setTicket] = useState({})
  const [total, setTotal] = useState(0)
  const [cambio, setCambio] = useState(0)
  const [open, setOpen] = useState(false)
  const ticketRef = useRef()
  
  useEffect(() => {
    socket.emit('fetch-payments')
  }, [])

  useEffect(() => {
      socket.on('loading-payments', payments => {
        setPayments(payments.filter(payment => payment.status === 'pending'))
      })
  }, [socket])

  useEffect(() => {
    socket.on('payment-created', () => {
      socket.emit('fetch-payments')
    })
  }, [socket])

  useEffect(() => {
    socket.on('payment-updated', () => {
      socket.emit('fetch-payments')
    })
  }, [socket])

  const agregarTiket = (payment) => {
    setTicket(payment)
    getTotal(payment)
  }

  const getTotal = (pay) => {
    let total = 0
    pay.pedido.map((platillo) => {
      const subtotal = platillo.cantidad * platillo.meal_price
      return total += subtotal 
    })
    setTotal(total)
  }

  const handleClose = () => setOpen(false)
  const cerrarOrden = () => {
    setOpen(true)
  }

  const onChange = ({ target: { value } }) => {
    const cambio = parseInt(value) - total
    setCambio(cambio)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const update = {
      ...ticket,
      amount: total,
      status: 'paid'
    }
    socket.emit('update-payment', update)
    setTicket({})
    setTotal(0)
    setCambio(0)
    handlePrint()
  }

  const handlePrint = useReactToPrint({
    content: () => ticketRef.current 
  })
  return(
    <Layout>
      <div className={styles.caja}>
        <div className={styles.cuentas}>
          {payments.map(payment => (
          <InfoCard key={payment._id}>
            <p>Mesa { payment.mesa }</p>
            <Button text="Ver detalles" icon={faMoneyBill} onClick={agregarTiket} parameters={payment} />
          </InfoCard>
          ))}
        </div>
        <div className={styles.ticket}>
          <h3>Cuenta Mesa { ticket.mesa }</h3>
          <table>
            <thead>
              <tr>
                <th>Cantidad</th>
                <th>Platillo</th>
                <th>Precio</th>
                <th>Importe</th>
              </tr>
            </thead>
            <tbody>
              {ticket.pedido && ticket.pedido.map(platillo => 
                <tr key={platillo._id}>
                  <td>{platillo.cantidad}</td>
                  <td style={{ textAlign: 'left' }}>{platillo.meal_name}</td>
                  <td>{ platillo.meal_price }.0</td>
                  <td>{ platillo.meal_price * platillo.cantidad }.0</td>
                </tr>
              )}
            </tbody>
          </table>
          <div className={styles.total}>
            <h2><strong>TOTAL:</strong> $ {total.toFixed(2)}</h2>
          </div>
          <Button
            text="Cobrar"
            icon={faMoneyBills}
            onClick={cerrarOrden}
            parameters={null}
          />
          <Modal state={open} handleClose={handleClose}>
            <form style={{color: '#000'}} onSubmit={onSubmit}>
              <h2>TOTAL: $ {total.toFixed(2)}</h2>
              <p>Cambio: $ {isNaN(cambio) ? 0 : cambio.toFixed(2)}</p>
              <input type="text" onChange={onChange}/>
              <button>Pagar</button>
              <div hidden>
                <Tiket
                  ticket={ticket}
                  total={total}
                  cambio={cambio}
                  ref={ticketRef}
                />
              </div>
            </form>
          </Modal>
        </div>
      </div>
    </Layout>
  ) 
}

export default Caja
