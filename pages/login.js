import {useRef} from 'react'
import Image from 'next/image'
import { Button } from '../components'
import styles from '../styles/Login.module.css'
import Logo from '../Logo.jpg'

const Login = () => {
  const form = useRef(null)

  const onSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(form.current)
    const data = JSON.stringify(Object.fromEntries(formData))
    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      data,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    console.log(response)
  }

  return( 
    <div className={styles.loginContainer}>
      <form ref={form} className={styles.loginForm} onSubmit={onSubmit}>
        <div className={styles.loginImageContainer}>
          <Image src={Logo} alt="El Rincon"/>
        </div>
        <input type="text" placeholder="Usuario" name='username'/>
        <input type="password" placeholder="Contraseña" name='password'/>
        <Button text="Log In" onClick={() => console.log('clickeado')} parameters={null}/>
      </form>
    </div>
  ) 
}

export default Login
