import styles from '../styles/InfoCard.module.css'

export default ({ children }) => {
  return(
    <div className={styles.info}>
      {children} 
    </div>
  ) 
}

 
