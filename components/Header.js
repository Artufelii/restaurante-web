import Image from 'next/image'
import Link from 'next/link'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faBars} from "@fortawesome/free-solid-svg-icons"
import styles from '../styles/Header.module.css'
import Logo from '../Logo.jpg'
import useWindowSize from '../hooks/useWindowSize'
import {useState} from 'react'
import CustomModal from './CustomModal'

const Header = () => {
  const size = useWindowSize()
  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(!show)
  }
  
return(
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.imageContainer}>
          <Image 
            src={Logo} 
            width={size.width < 900 ? 70 : 100 } 
            height={size.width < 900 ? 70 : 100}
          />
        </div>
        <div className={styles.listContainer}>
          {size.width < 900 
            ? <div className={styles.iconContainer} onClick={handleClose}>
                <FontAwesomeIcon icon={faBars} />
              </div>
            : <ul className={styles.list}>
            <li>
              <Link href="/">
                <a>Menu</a>
              </Link>
            </li>
            <li>
              <Link href="/ordenes">
                <a>Ordenes</a>
              </Link>
            </li>
            <li>
              <Link href="/mesas">
                <a>Mesas</a>
              </Link>
            </li>
            <li>
              <Link href="/caja">
                <a>Caja</a>
              </Link>
            </li>
            <li>
              <Link href="/login">
                <a>Log In</a>
              </Link>
            </li>
          </ul>
          }
        </div>
        <CustomModal state={show} handleClose={handleClose}>
          <div className={styles.modalContainer}>
            <div className={styles.modalLink}>
              <Link href="/">
                <a>Menu</a>
              </Link>
            </div>
            <div className={styles.modalLink}>
              <Link href="/ordenes">
                <a>Ordenes</a>
              </Link>
            </div>
            <div className={styles.modalLink}>
              <Link href="/mesas">
                <a>Mesas</a>
              </Link>
            </div>
            <div className={styles.modalLink}>
              <Link href="/caja">
                <a>Caja</a>
              </Link>
            </div>
            <div className={styles.modalLink}>
              <Link href="/login">
                <a>Log In</a>
              </Link>
            </div>
          </div>
        </CustomModal>
      </nav>
    </header>
  )
}

export default Header
