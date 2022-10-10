import Image from 'next/image'
import styles from '../styles/Card.module.css'

export default ({ url, title }) => {
  return(
    <div className={styles.card}>
      <Image src={url} width={100} height={100} />
      <p>{ title }</p>
    </div>
  )
}

