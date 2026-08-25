import {useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import Image from 'next/image'
import Link from 'next/link'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faBars} from "@fortawesome/free-solid-svg-icons"
import styles from '../styles/Header.module.css'
import Logo from '../Logo.jpg'
import useWindowSize from '../hooks/useWindowSize'
import CustomModal from './CustomModal'
import {verifyToken} from '../helpers'

const Header = () => {
  const router = useRouter()
  const size = useWindowSize()
  const [show, setShow] = useState(false);
  const [user, setUser] = useState({});

  const handleClose = () => {
    setShow(!show)
  }

  const logout = () => {
    setUser({})
    localStorage.removeItem('token')
    // Recarga completa para que el socket cierre la sesión del lado servidor
    window.location.replace('/')
  }

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      localStorage.clear()
      router.push('/login')
      return
    }

    setUser(decoded)
  }, [])

  return(
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.imageContainer}>
          <Image 
            src={Logo} 
            width={size.width < 900 ? 70 : 100 } 
            height={size.width < 900 ? 70 : 100}
            alt="El Rincon"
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
            { user.role === 'cocina' || 
              user.role === 'servicio' ||
              user.role === 'admin' ? 
                <>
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
                </>
              : null
            }
            {user.role === 'caja' ||
              user.role === 'admin' ? 
                <li>
                  <Link href="/caja">
                    <a>Caja</a>
                  </Link>
                </li>
              : null
            }
            {user.role === 'admin' 
              ? <li>
                  <Link href="/cortes">
                    <a>Cortes</a>
                  </Link>
                </li>
              : null
            }
            {!user.role 
              ? <li>
                  <Link href="/login">
                    <a>Log In</a>
                  </Link>
                </li>
              : <li onClick={logout}>
                  <a>
                    Log Out
                  </a>
                </li>
            }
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
            { user.role === 'cocina' || 
              user.role === 'servicio' ||
              user.role === 'admin' ? 
                <>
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
                </>
              : null
            }
            {user.role === 'caja' ||
              user.role === 'admin' ? 
                <div className={styles.modalLink}>
                  <Link href="/caja">
                    <a>Caja</a>
                  </Link>
                </div>
              : null
            }
            {user.role === 'admin' 
              ? <div className={styles.modalLink}>
                  <Link href="/cortes">
                    <a>Cortes</a>
                  </Link>
                </div>
              : null
            }
            {!user.role 
              ? <div className={styles.modalLink}>
                  <Link href="/login">
                    <a>Log In</a>
                  </Link>
                </div>
              : <div className={styles.modalLink} onClick={logout}>
                  <Link href='/'>
                    <a>Log Out</a>
                  </Link>
                </div>
            }
          </div>
        </CustomModal>
      </nav>
    </header>
  )
}

export default Header
