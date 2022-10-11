import {faMoneyCheckDollar, faPenSquare} from "@fortawesome/free-solid-svg-icons"
import {useEffect, useState} from "react";
import {Button, InfoCard, Layout} from "../components"
import styles from '../styles/Mesas.module.css'

const Mesas = () => {
  const [mesas, setMesas] = useState([]);

  useEffect(() => {
    setMesas(JSON.parse(localStorage.getItem('mesas')))
  });
  
  
  return(
    <Layout>
      <div className={styles.mesas}>
        {mesas.map(mesa => 
          <InfoCard>
            <h3>Mesa {mesa.mesa}</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Cantidad</th>
                  <th>Platillo</th>
                </tr>
              </thead>
              <tbody>
                {mesa.nota.map(platillo => 
                  <tr>
                    <td>{platillo.cantidad}</td>
                    <td style={{ textAlign: 'left' }}>{platillo.meal_name}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className={styles.buttonContainer}>
              <div><Button text='Agregar' icon={faPenSquare} /></div>
              <div><Button text='Cerrar Cuenta' icon={faMoneyCheckDollar} /></div>
            </div>
          </InfoCard>
        )}
      </div>
    </Layout>
  )
}

export default Mesas
