import {faMoneyCheckDollar, faPenSquare} from "@fortawesome/free-solid-svg-icons"
import {useEffect, useState} from "react";
import {Button, InfoCard, Layout, Modal, Nota} from "../components"
import styles from '../styles/Mesas.module.css'

const Mesas = () => {
  const [mesas, setMesas] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch('http://localhost:3000/api/orders')
      .then(res => res.json())
      .then(ordenes => {
        setMesas(ordenes)
      })
  }, []);
  
  const handleClose = () => setOpen(false)
  const editarOrden = (mesa) => {
    setOpen(true)
  }
  
  const cerrarOrden = (mesa) => {
    fetch('http://localhost:3000/api/orders', {
      method: 'DELETE',
      body: JSON.stringify(mesa),
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }

  return(
    <Layout>
      <div className={styles.mesas}>
        {mesas.map(mesa => 
          <InfoCard key={mesa._id}>
            <h3>Mesa {mesa.mesa}</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Cantidad</th>
                  <th>Platillo</th>
                </tr>
              </thead>
              <tbody>
                {mesa.pedido.map(platillo => 
                  <tr key={platillo._id}>
                    <td>{platillo.cantidad}</td>
                    <td style={{ textAlign: 'left' }}>{platillo.meal_name}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className={styles.buttonContainer}>
              <div style={{margin: '0 5px', width: '50%'}}>
                <Button
                  text='Agregar'
                  icon={faPenSquare}
                  onClick={editarOrden}
                  parameters={mesa}
                />
              </div>
              <div style={{margin: '0 5px', width: '50%'}}>
                <Button
                  text='Cerrar Cuenta'
                  icon={faMoneyCheckDollar}
                  onClick={cerrarOrden}
                  parameters={mesa}
                />
              </div>
            </div>
            <Modal state={open} handleClose={handleClose}>
              <Nota nota={mesa.pedido} />
            </Modal>
          </InfoCard>
        )}
      </div>
    </Layout>
  )
}

export default Mesas
