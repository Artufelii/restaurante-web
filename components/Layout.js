import Head from 'next/head'
import styles from '../styles/Home.module.css'
import Header from './Header'

const Layout = ({ children }) => {
  return(
    <div className={styles.container}>
      <Head>
        <title>El Rincón | Gestión de restaurante</title>
        <meta name="description" content="Sistema de gestión de pedidos, mesas, caja y cortes para El Rincón." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      { children }
    </div>
  )
}

export default Layout

