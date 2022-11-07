import styles from '../styles/Card.module.css'

const Card = ({ meal, agregarNota }) => {
  return(
    <div className={styles.card} onClick={() => agregarNota(meal) }>
      <h2>{ meal.meal_name }</h2>
      <p>{ meal.meal_desc }</p>
    </div>
  )
}

export default Card

