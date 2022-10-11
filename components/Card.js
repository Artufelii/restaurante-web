import Image from 'next/image'
import styles from '../styles/Card.module.css'

export default ({ meal, agregarNota }) => {
  return(
    <div className={styles.card} onClick={() => agregarNota(meal) }>
      <Image src={meal.meal_image} width={100} height={100} />
      <p>{ meal.meal_name }</p>
    </div>
  )
}

