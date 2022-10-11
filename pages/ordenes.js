import {faCheck} from "@fortawesome/free-solid-svg-icons"
import {useEffect, useState} from "react";
import {InfoCard, Layout, Button} from "../components"
import styles from '../styles/Ordenes.module.css'

const Ordenes = () => {
  const [ordenes, setOrdenes] = useState([]);
  useEffect(() => {
    setOrdenes( JSON.parse(localStorage.getItem('ordenes')))
  }, [])

  const onClick = (meal) => {
    const filter = ordenes.filter(orden => orden.mesa !== meal.mesa)
    setOrdenes(filter)
    localStorage.setItem('ordenes', JSON.stringify(filter))
  }

  return(
    <Layout>
      <div className={styles.ordenes}>
        {ordenes.map(orden => 
          <InfoCard key={orden.meal_name}>
            <h3>Mesa {orden.mesa}</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Cantidad</th>
                  <th>Platillo</th>
                </tr>
              </thead>
              <tbody>
                {orden.nota.map(platillo => 
                  <tr key={platillo.meal_name}>
                    <td>{platillo.cantidad}</td>
                    <td style={{ textAlign: 'left' }}>{platillo.meal_name}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <p><strong>Nota:</strong> {orden.obs}</p>
            <Button text='Completado' icon={faCheck} onClick={onClick} parameters={orden}/>
          </InfoCard>
        )

        }
      </div>
    </Layout>
  )
}

export default Ordenes
