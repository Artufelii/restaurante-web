import Image from "next/image"
import {forwardRef} from "react"
import styles from '../styles/Tiket.module.css'
import Logo from '../Logo.jpg'

const Tiket = forwardRef((props, ref) => {
  const { ticket, total, cambio } = props
  return(
    <div className={styles.print} ref={ref}>
      <div>
        <Image src={Logo} width={100} height={100} alt="El Rincon"/>
      </div>
      <div>
        <p style={{ textAlign: 'right' }}>{new Date().toLocaleDateString()}</p>
        <p>Av. del parque #35</p>
        {/* _id puede no existir si el tiket aún no tiene cuenta asignada */}
        <p>Ticket: {ticket._id ? ticket._id.slice(-6) : '------'}</p>
      </div>
      <table>
        <thead>
          <tr>
            <th>Cantidad</th>
            <th>Platillo</th>
            <th>Importe</th>
          </tr>
        </thead>
        <tbody>
          {ticket.pedido && ticket.pedido.map(platillo => 
            <tr key={platillo._id}>
              <td>{platillo.cantidad}</td>
              <td style={{ textAlign: 'left' }}>{platillo.meal_name}</td>
              <td>{(platillo.meal_price * platillo.cantidad).toFixed(2)}</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className={styles.info}>
        <p>TOTAL: ${total.toFixed(2)}</p>
        <p>Cambio: ${cambio.toFixed(2)}</p>
      </div>
      <div>¡Gracias por tu preferencia!</div>
    </div>
  ) 
})

Tiket.displayName = 'Tiket'

export default Tiket
