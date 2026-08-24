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
  const [payError, setPayError] = useState('')
  const [printData, setPrintData] = useState(null)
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
    if (!socket) return
    const onLoading = payments => {
      setPayments(payments.filter(payment => payment.status === 'pending'))
    }
    const refetch = () => socket.emit('fetch-payments')

    socket.on('loading-payments', onLoading)
    socket.on('payment-created', refetch)
    socket.on('payment-updated', refetch)
    socket.emit('fetch-payments')

    // Sin el cleanup, los listeners se acumulan en cada navegación
    return () => {
      socket.off('loading-payments', onLoading)
      socket.off('payment-created', refetch)
      socket.off('payment-updated', refetch)
    }
  }, [socket])


  const agregarTiket = (payment) => {
    // No se hace spread del ticket anterior: arrastraría method/cash/card
    // de una cuenta ya pagada a la siguiente
    setTicket({
      _id: payment._id,
      mesa: payment.mesa,
      pedido: payment.pedido || [],
      status: payment.status,
    })
    getTotal(payment)
  }

  const getTotal = (pay) => {
    let total = 0
    ;(pay.pedido || []).forEach((platillo) => {
      const subtotal = platillo.cantidad * platillo.meal_price
      return total += subtotal
    })
    setTotal(total)
  }

  const handleClose = () => setOpen(!open)

  const onBlur = () => {
    const c = (Number(card) || 0) + (Number(cash) || 0) - total
    setCambio(c)
  }

  const onChange = ({ target: { name, value } }) => {
    if (name === 'cambio') {
      // Método efectivo: el input recibe el dinero entregado por el cliente
      const recibido = Number(value) || 0
      setCambio(recibido - total)
      return
    }

    if (name === 'cash') {
      setCash(Number(value) || 0)
      setPayError('')
    }

    if (name === 'card') {
      setCard(Number(value) || 0)
      setPayError('')
    }

    if (name === 'method') {
      setMethod(value)
      setPayError('')
    }

    setTicket({
      ...ticket,
      [name]: value,
    })
  }

  const onSubmit = (e) => {
    e.preventDefault()

    const totalNum = Number(total) || 0
    let paidCard = 0
    let paidCash = 0
    let cambioFinal = 0

    if (!ticket.method && !method) {
      setPayError('Selecciona un método de pago')
      return
    }

    const metodo = ticket.method || method

    if (metodo === 'cash') {
      // En efectivo la caja recibe el total exacto; el cambio es lo que
      // se devuelve al cliente y no entra al corte
      if ((Number(cambio) || 0) < 0) {
        setPayError('El efectivo recibido es menor que el total')
        return
      }
      cambioFinal = Number(cambio) || 0
      paidCash = totalNum
    } else if (metodo === 'card') {
      paidCard = totalNum
    } else {
      // Mixto: la tarjeta cubre su parte y el efectivo absorbe el cambio.
      // Antes el cambio nunca se descontaba del efectivo guardado.
      const enteredCard = Number(ticket.card) || 0
      const enteredCash = Number(ticket.cash) || 0
      if (enteredCard + enteredCash < totalNum) {
        setPayError('La suma de tarjeta y efectivo no cubre el total')
        return
      }
      cambioFinal = Math.max(0, enteredCard + enteredCash - totalNum)
      paidCard = enteredCard
      paidCash = enteredCash - cambioFinal
      setCambio(cambioFinal)
    }

    const update = {
      ...ticket,
      amount: totalNum,
      status: 'paid',
      card: paidCard,
      cash: paidCash,
    }
    socket.emit('update-payment', update)

    // Snapshot para la impresión: sobrevive al reset del estado.
    // El efecto lo imprime cuando el DOM ya está actualizado.
    setPrintData({
      ticket: { ...update },
      total: totalNum,
      cambio: cambioFinal,
    })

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
    setCash(0)
    setCard(0)
    setMethod('')
    setPayError('')
    setOpen(false)
  }

  const handlePrint = useReactToPrint({
    content: () => ticketRef.current,
    onAfterPrint: () => setPrintData(null),
  })

  // Se imprime tras el commit del DOM con el snapshot completo.
  useEffect(() => {
    if (printData) {
      handlePrint()
    }
  // handlePrint se omite de las deps a propósito: su identidad cambia en
  // cada render y re-ejecutar este efecto imprimiría duplicado.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [printData])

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
                  <td>{platillo.meal_price.toFixed(2)}</td>
                  <td>{(platillo.meal_price * platillo.cantidad).toFixed(2)}</td>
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
              {payError !== '' ? <p style={{ color: '#C71D1D' }}>{payError}</p> : null}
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
                {printData && (
                  <Tiket
                    ticket={printData.ticket}
                    total={printData.total}
                    cambio={printData.cambio}
                    ref={ticketRef}
                  />
                )}
              </div>
            </form>
          </CustomModal>
        </div>
      </div>
    </Layout>
  ) 
}

export default Caja
