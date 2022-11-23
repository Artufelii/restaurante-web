import {useContext, useEffect, useState} from "react";
import {faCheckSquare, faCircleXmark} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import styles from '../styles/Nota.module.css'
import Button from './Button'
import {SocketContext} from "../context/SocketContext";

const Nota = ({ nota, setNota, eliminarPlatillo, setCantidad }) => {
  const { socket, mesaToUpdate, setMesaToUpdate } = useContext(SocketContext)
  const [error, setError] = useState('');
  const [orden, setOrden] = useState({
    mesa: mesaToUpdate.mesa ? mesaToUpdate.mesa : '',
    personas: mesaToUpdate.personas ? mesaToUpdate.personas : '',
    obs: mesaToUpdate.obs ? mesaToUpdate.obs : '',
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
    if (orden.mesa === '') {
      setError('No has agregado la mesa')
      return
    }

    if (orden.pedido.length === 0) {
      setError('No has agregado ningun platillo')
      return
    }

    if (mesaToUpdate._id) {
      const update = {
        ...orden,
        _id: mesaToUpdate._id,
        completed: false
      }
      socket.emit('update-order', update)
      setMesaToUpdate([])
    } else {
      socket.emit('create-order', orden)
    }

    setOrden({
      mesa: '',
      personas: '',
      obs: '',
      pedido: []
    })
    setNota([])
    setCantidad(0)
  }

  const handleChange = ({target: { name, value }}) => {
    setOrden({
      ...orden,
      [name]: value
    })
    setError('')
  }

  return(
    <form className={styles.form} onSubmit={onSubmit}>
      <h2>¡Nuevo Pedido!</h2>
      {error !== '' ? <p className={styles.error}>{error}</p> : null}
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

export default Nota

 
