import {faMoneyCheckDollar, faPenSquare} from "@fortawesome/free-solid-svg-icons"
import {useEffect, useState} from "react";
import {Button, InfoCard, Layout, Modal, Nota} from "../components"
import styles from '../styles/Mesas.module.css'

const Mesas = () => {
  const [mesas, setMesas] = useState([]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setMesas(JSON.parse(localStorage.getItem('mesas')))
  }, []);
  
  const handleClose = () => setOpen(false)
  const editarOrden = (mesa) => {
    console.log(mesa)
    setOpen(true)
  }
  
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
              <div><Button text='Agregar' icon={faPenSquare} onClick={editarOrden} parameters={mesa}/></div>
              <div><Button text='Cerrar Cuenta' icon={faMoneyCheckDollar} /></div>
            </div>
          </InfoCard>
        )}
        <Modal state={open} handleClose={handleClose}>
          Hola
        </Modal>
      </div>
    </Layout>
  )
}

export default Mesas
