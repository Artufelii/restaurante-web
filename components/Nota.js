import {useEffect, useState} from "react";
import {faCheckSquare, faCircleXmark} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import styles from '../styles/Nota.module.css'
import Button from './Button'

export default ({ nota, setNota, eliminarPlatillo }) => {
  const [orden, setOrden] = useState({
    mesa: '',
    personas: '',
    obs: '',
    pedido: nota
  })

  useEffect(() => {
    setOrden({
      ...orden,
      pedido: nota
    })
  }, [nota]);
  
  const onSubmit = async (e) => {
    e.preventDefault()
    const response = await fetch('http://localhost:3000/api/orders', {
      method: 'POST',
      body: JSON.stringify(orden),
      headers: {
        'Content-Type': 'application/json'
      }
    })

    console.log(response)
    
    if (!localStorage.getItem('ordenes')) {
      const nuevaOrden = JSON.stringify([orden])
      localStorage.setItem('ordenes', nuevaOrden)
      localStorage.setItem('mesas', nuevaOrden)
      return
    }
    const ordenes = JSON.parse(localStorage.getItem('ordenes'))
    ordenes.push(orden)
    localStorage.setItem('ordenes', JSON.stringify(ordenes))
    localStorage.setItem('mesas', JSON.stringify(ordenes))
    setOrden({
      mesa: '',
      personas: '',
      obs: '',
      nota: []
    })
    setNota([])
  }

  const handleChange = ({target: { name, value }}) => {
    setOrden({
      ...orden,
      [name]: value
    })
  }

  return(
    <form className={styles.form} onSubmit={onSubmit}>
      <h2>¡Nuevo Pedido!</h2>
      <div className={styles.inputContainer}>
        <label htmlFor="mesa">N° de Mesa</label>
        <input
          id="mesa"
          name="mesa"
          type="text"
          value={orden.mesa}
          onChange={handleChange}
        />
      </div>
      <div className={styles.inputContainer}>
        <label htmlFor="personas">N° de Personas</label>
        <input
          id="personas"
          name="personas"
          type="text"
          value={orden.personas}
          onChange={handleChange}
        />
      </div>

      <div className={styles.pedido}>
        <table>
          <thead>
            {nota.length !== 0 
              ? <tr>
                  <th>Cantidad</th>
                  <th>Platillo</th>
                  <th>Precio</th>
                  <th>Eliminar</th>
                </tr>
              : null
            }
          </thead>
          <tbody>
            {nota.map(x => 
              <tr key={x.meal_name}>
                <td>{x.cantidad}</td>
                <td style={{ textAlign: 'left' }}>{x.meal_name}</td>
                <td>${x.meal_price}.00</td>
                <td>
                  <div style={{ width: '15px', height: '15px', cursor: 'pointer', margin: 'auto' }} onClick={() => eliminarPlatillo(x)}>
                    <FontAwesomeIcon icon={faCircleXmark} />
                  </div>
                </td>
              </tr>)
            }
          </tbody>
        </table>
      </div>
      <textarea
        className={styles.textarea}
        placeholder="Observaciones"
        name="obs"
        onChange={handleChange}
        value={orden.obs}
      />
      <Button
        text='Realizar Pedido'
        icon={faCheckSquare}
        onClick={() => {}}
      />
    </form>
  ) 
}

 
