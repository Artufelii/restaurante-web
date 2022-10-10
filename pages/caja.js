import {InfoCard, Layout} from "../components"
import styles from '../styles/Tiket.module.css'

const Caja = () => {
  return(
    <Layout>
      <div className={styles.caja}>
        <div className={styles.cuentas}>
          <InfoCard>
          </InfoCard>
        </div>
        <div className={styles.tiket}>
          <InfoCard>
          </InfoCard>
        </div>
      </div>
    </Layout>
  ) 
}

export default Caja
