import {faMoneyCheckDollar, faPenSquare} from "@fortawesome/free-solid-svg-icons"
import {Button, InfoCard, Layout} from "../components"
import styles from '../styles/Mesas.module.css'

const Mesas = () => {
  return(
    <Layout>
      <div className={styles.mesas}>
        <InfoCard>
          <h3>Mesa 1</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Cantidad</th>
                <th>Platillo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td style={{ textAlign: 'left' }}>Nachos con Arrachera</td>
              </tr>
              <tr>
                <td>1</td>
                <td style={{ textAlign: 'left' }}>Nachos con Chorizo</td>
              </tr>
            </tbody>
          </table>
          <div className={styles.buttonContainer}>
            <div><Button text='Agregar' icon={faPenSquare} /></div>
            <div><Button text='Cerrar Cuenta' icon={faMoneyCheckDollar} /></div>
          </div>
        </InfoCard>
      </div>
    </Layout>
  )
}

export default Mesas
