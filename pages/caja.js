import {faMoneyBill, faMoneyBills} from "@fortawesome/free-solid-svg-icons"
import {Button, InfoCard, Layout} from "../components"
import styles from '../styles/Tiket.module.css'

const Caja = () => {
  return(
    <Layout>
      <div className={styles.caja}>
        <div className={styles.cuentas}>
          <InfoCard>
            <p>Mesa 1</p>
            <Button text="Cobrar" icon={faMoneyBill} />
          </InfoCard>
          <InfoCard>
            <p>Mesa 1</p>
            <Button text="Cobrar" icon={faMoneyBill} />
          </InfoCard>
          <InfoCard>
            <p>Mesa 1</p>
            <Button text="Cobrar" icon={faMoneyBill} />
          </InfoCard>
          <InfoCard>
            <p>Mesa 1</p>
            <Button text="Cobrar" icon={faMoneyBill} />
          </InfoCard>
        </div>
        <div className={styles.tiket}>
          <h3>Cuenta Mesa 1</h3>
          <table>
            <thead>
              <tr>
                <th>Cantidad</th>
                <th>Platillo</th>
                <th>Precio</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td style={{ textAlign: 'left' }}>Nachos con Arrachera</td>
                <td>$120.00</td>
              </tr>
              <tr>
                <td>1</td>
                <td style={{ textAlign: 'left' }}>Nachos con Chorizo</td>
                <td>$120.00</td>
              </tr>
            </tbody>
          </table>
          <div className={styles.total}>
            <p><strong>Total sin IVA:</strong> $240.00</p>
            <p><strong>IVA:</strong> $38.40</p>
            <p><strong>TOTAL:</strong> $278.40</p>
          </div>
          <Button text="Pagar" icon={faMoneyBills} />
        </div>
      </div>
    </Layout>
  ) 
}

export default Caja
