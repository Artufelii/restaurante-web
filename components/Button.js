import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import styles from '../styles/Button.module.css'

export default ({ text, icon=null, onClick, parameters }) => {
  return (
    <button className={styles.button} onClick={() => onClick(parameters) }>
      { icon 
        ? <div className={styles.iconContainer}><FontAwesomeIcon icon={icon} /></div>
        : null
      }
      { text }
    </button>
  ) 
}

