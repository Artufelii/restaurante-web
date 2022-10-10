import {faCheck} from "@fortawesome/free-solid-svg-icons"
import {InfoCard, Layout, Button} from "../components"
import styles from '../styles/Ordenes.module.css'

const Ordenes = () => {
  return(
    <Layout>
      <div className={styles.ordenes}>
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
          <p><strong>Nota:</strong> Los Nachos con Arrachera sin cebolla</p>
          <Button text='Completado' icon={faCheck} />
        </InfoCard>
        <InfoCard>
          <h3>Mesa 2</h3>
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
          <p><strong>Nota:</strong> Los Nachos con Arrachera sin cebolla</p>
          <Button text='Completado' icon={faCheck} />
        </InfoCard>
        <InfoCard>
          <h3>Mesa 3</h3>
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
          <p><strong>Nota:</strong> Los Nachos con Arrachera sin cebolla</p>
          <Button text='Completado' icon={faCheck} />
        </InfoCard>
      </div>
    </Layout>
  )
}

export default Ordenes
