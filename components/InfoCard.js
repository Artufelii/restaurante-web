import styles from '../styles/InfoCard.module.css'

const InfoCard = ({ children }) => {
  return(
    <div className={styles.info}>
      {children} 
    </div>
  ) 
}

export default InfoCard

 
