import {faCheckSquare, faCircleXmark} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import styles from '../styles/Nota.module.css'
import Button from './Button'

export default ({ nota }) => {
  const onClick = () => {
    console.log('clickeado')
  }

  return(
    <form className={styles.form}>
      <h2>¡Nuevo Pedido!</h2>
      <div className={styles.inputContainer}>
        <label htmlFor="mesa">N° de Mesa</label>
        <input id="mesa" name="mesa" type="text" />
      </div>
      <div className={styles.inputContainer}>
        <label htmlFor="cantidad">N° de Personas</label>
        <input id="cantidad" name="cantidad" type="text" />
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
              <tr>
                <td>{x.cantidad}</td>
                <td style={{ textAlign: 'left' }}>{x.meal_name}</td>
                <td>${x.meal_price}.00</td>
                <td>
                  <div style={{ width: '15px', height: '15px', cursor: 'pointer', margin: 'auto' }}>
                    <FontAwesomeIcon icon={faCircleXmark} />
                  </div>
                </td>
              </tr>)
            }
          </tbody>
        </table>
      </div>
      <textarea className={styles.textarea} placeholder="Observaciones"></textarea>
      <Button
        text='Realizar Pedido'
        icon={faCheckSquare}
        onClick={onClick}
      />
    </form>
  ) 
}

 
