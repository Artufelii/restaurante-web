import {useContext, useEffect, useRef, useState} from "react"
import {useRouter} from "next/router"
import {faCreditCard, faMoneyBill, faMoneyBills, faMoneyBillWave} from "@fortawesome/free-solid-svg-icons"
import {Button, InfoCard, Layout, CustomModal} from "../components"
import styles from '../styles/Tiket.module.css'
import {SocketContext} from "../context/SocketContext"
import {useReactToPrint} from "react-to-print"
import Tiket from "../components/Tiket"
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome"
import {verifyToken} from "../helpers"

const Caja = () => {
  const { socket } = useContext(SocketContext)
  const router = useRouter()
  const [payments, setPayments] = useState([])
  const [ticket, setTicket] = useState({})
  const [total, setTotal] = useState(0)
  const [cambio, setCambio] = useState(0)
  const [cash, setCash] = useState(0)
  const [card, setCard] = useState(0)
  const [method, setMethod] = useState('')
  const [open, setOpen] = useState(false)
  const ticketRef = useRef()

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

    if (decoded.role !== 'admin' && decoded.role !== 'caja') {
      router.push('/')
    }
  }, [])
  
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
    setTicket({
      ...ticket,
      ...payment
    })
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

  const handleClose = () => setOpen(!open)

  const onBlur = () => {
    const c = (card + cash) - total
    setCambio(c) 
  }

  const onChange = ({ target: { name, value } }) => {
    if (name === 'cambio') {
      const cambio = parseInt(value) - total
      setCambio(cambio)
      return
    }

    if (name === 'cash') {
      setCash(parseInt(value))
      setMethod('cash')
    }

    if (name === 'card') {
      setCard(parseInt(value))
      setMethod('card')
    }
    setTicket({
      ...ticket,
      [name]: value,
    })
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const update = {
      ...ticket,
      amount: total,
      status: 'paid',
      card: ticket.card === 0 && ticket.method === 'card' ? total : method === 'card' ? ticket.card - cambio : ticket.card, 
      cash: ticket.cash === 0 && ticket.method === 'cash' ? total : method === 'cash' ? ticket.cash - cambio : ticket.cash, 
    }
    socket.emit('update-payment', update)
    setTicket({
      mesa: '',
      pedido: [],
      status: '',
      amount: 0,
      method: '',
      cash: 0,
      card: 0
    })
    setTotal(0)
    setCambio(0)
    handlePrint()
    setOpen(false)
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
            onClick={handleClose}
            parameters={null}
          />
          <CustomModal state={open} handleClose={handleClose}>
            <form style={{color: '#000'}} onSubmit={onSubmit}>
              <h2>TOTAL: $ {total.toFixed(2)}</h2>
              <p>Cambio: $ {isNaN(cambio) ? 0 : cambio.toFixed(2)}</p>
              <div onChange={onChange} style={{ display: 'flex', justifyContent: 'space-evenly', margin: '10px 0'}}>
                <div>
                  <input type="radio" id="cash" name="method" value="cash"/>
                  <label htmlFor="cash">
                    <FontAwesomeIcon icon={faMoneyBillWave} />
                  </label>
                </div>
                <div>
                  <input type="radio" id="card" name="method" value="card" />
                  <label htmlFor="card">
                    <FontAwesomeIcon icon={faCreditCard} />
                  </label>
                </div>
                <div>
                  <input type="radio" id="mix" name="method" value="mix" />
                  <label htmlFor="mix">
                    <FontAwesomeIcon icon={faCreditCard} />
                    <FontAwesomeIcon icon={faMoneyBillWave} />
                  </label>
                </div>
              </div>
              {ticket.method === 'mix' ? 
                <div>
                  <label htmlFor="card">Tarjeta:</label>
                  <input
                    style={{ backgroundColor: '#fff', border: 'none', borderBottom: '1px solid #000', width: 50, color: '#000' }}
                    type="text"
                    id="card"
                    name="card"
                    onChange={onChange}
                    onBlur={onBlur}
                  />
                  <label htmlFor="cash">Efectivo:</label>
                  <input
                    style={{ backgroundColor: '#fff', border: 'none', borderBottom: '1px solid #000', width: 50, color: '#000' }}
                    type="text"
                    id="cash"
                    name="cash"
                    onChange={onChange}
                    onBlur={onBlur}
                  />
                </div>
              : null}
              {ticket.method === 'cash' ?
                <>
                  <label htmlFor="cambio">Efectivo:</label>
                  <input 
                    style={{ backgroundColor: '#fff', border: 'none', borderBottom: '1px solid #000', width: 50, color: '#000' }}
                    type="text" 
                    name="cambio" 
                    id="cambio"
                    onChange={onChange}
                  />
                </>
              : null }
              <div style={{ marginTop: '10px'}}>
                <Button text="Pagar" onClick={() => {}} parameters={null} />
              </div>
              <div hidden>
                <Tiket
                  ticket={ticket}
                  total={total}
                  cambio={cambio}
                  ref={ticketRef}
                />
              </div>
            </form>
          </CustomModal>
        </div>
      </div>
    </Layout>
  ) 
}

export default Caja
