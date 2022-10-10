import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import styles from '../styles/Button.module.css'

export default ({ text, icon=null, onClick }) => {
  return (
    <button className={styles.button} onClick={onClick}>
      { icon 
        ? <div className={styles.iconContainer}><FontAwesomeIcon icon={icon} /></div>
        : null
      }
      { text }
    </button>
  ) 
}

