import Image from 'next/image'
import Link from 'next/link'
import styles from '../styles/Header.module.css'
import Logo from '../Logo.jpg'
import useWindowSize from '../hooks/useWindowSize'

const Header = () => {
  const size = useWindowSize()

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
          <ul className={styles.list}>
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
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Header
