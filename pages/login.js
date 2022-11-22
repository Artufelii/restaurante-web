import {useRef, useState} from 'react'
import {useRouter} from 'next/router'
import Image from 'next/image'
import { Button } from '../components'
import styles from '../styles/Login.module.css'
import Logo from '../Logo.jpg'

const Login = () => {
  const form = useRef(null)
  const router = useRouter()
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const data = new FormData(form.current)
    const body = JSON.stringify(Object.fromEntries(data))
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      body,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    const { token, msg } = await response.json()

    if (!token) {
      setError(msg)
      setLoading(false)
      return
    }

    sessionStorage.setItem('token', token)
    setLoading(false)
    router.push('/')
  }

  return( 
    <div className={styles.loginContainer}>
      <form ref={form} className={styles.loginForm} onSubmit={onSubmit}>
        <div className={styles.loginImageContainer}>
          <Image src={Logo} alt="El Rincon"/>
        </div>
        <input type="text" placeholder="Usuario" name='username'/>
        <input type="password" placeholder="Contraseña" name='password'/>
        <Button text={loading ? '...cargando' : 'Log In'} onClick={() => {}} parameters={null}/>
        {error !== '' ? <p style={{color: '#000'}}>{error}</p> : <p></p>}
      </form>
    </div>
  ) 
}

export default Login
