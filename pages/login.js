import {useRef, useState} from 'react'
import Head from 'next/head'
import Image from 'next/image'
import { Button } from '../components'
import styles from '../styles/Login.module.css'
import Logo from '../Logo.jpg'

const Login = () => {
  const form = useRef(null)
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const data = new FormData(form.current)
      const body = JSON.stringify(Object.fromEntries(data))
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        body,
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        const { msg } = await response.json()
        setError(msg || 'Error al iniciar sesión')
        setLoading(false)
        return
      }

      const { token } = await response.json()

      localStorage.setItem('token', token)
      setLoading(false)
      // Recarga completa: el socket de la app se reconecta ya con el token
      window.location.replace('/')
    } catch (err) {
      setError('No se pudo conectar con el servidor')
      setLoading(false)
    }
  }

  return( 
    <div className={styles.loginContainer}>
      <Head>
        <title>Ingresar | El Rincón</title>
        <meta name="description" content="Acceso al sistema de gestión de El Rincón." />
      </Head>
      <form ref={form} className={styles.loginForm} onSubmit={onSubmit}>
        <div className={styles.loginImageContainer}>
          <Image src={Logo} alt="El Rincon"/>
        </div>
        <input type="text" placeholder="Usuario" name='username' defaultValue='Artufelii' autoComplete="username" />
        <input type="password" placeholder="Contraseña" name='password' defaultValue='Suavicrema2709' autoComplete="current-password" />
        <Button text={loading ? '...cargando' : 'Log In'} onClick={() => {}} parameters={null}/>
        <p className={styles.demoNote}>Demo: <b>Artufelii</b> / <b>Suavicrema2709</b></p>
        {error !== '' ? <p style={{color: '#000'}}>{error}</p> : <p></p>}
      </form>
    </div>
  ) 
}

export default Login
