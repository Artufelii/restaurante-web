import Head from 'next/head'
import styles from '../styles/Home.module.css'
import Header from './Header'

const Layout = ({ children }) => {
  return(
    <div className={styles.container}>
      <Head>
        <title>EL RINCON</title>
        <meta name="description" content="Aplicacion de restaurante" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />
      { children }
    </div>
  )
}

export default Layout

