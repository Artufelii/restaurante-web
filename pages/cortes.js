import {useEffect, useState} from "react";
import { useRouter } from "next/router";
import {faMoneyBill} from "@fortawesome/free-solid-svg-icons"
import {Button, Layout, InfoCard} from "../components"
import { getPayments, verifyToken } from '../helpers'
import styles from '../styles/Cortes.module.css'

const Cortes = () => {
  const router = useRouter()
  const [corte, setCorte] = useState(0);
  const [cash, setCash] = useState(0);
  const [card, setCard] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      localStorage.clear()
      router.push('/')
      return
    }

    // Este reporte solo es para administradores
    if (decoded.role !== 'admin') {
      router.push('/')
    }
  }, [])

  const corteDiario = async () => {
    const payments = await getPayments()

    // Rango del día actual en la zona horaria local; comparar strings
    // de fecha formateada dependeía del locale del cliente
    const now = new Date()
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const end = new Date(start)
    end.setDate(end.getDate() + 1)

    const current = payments.filter(payment => {
      const date = new Date(payment.date)
      return date >= start && date < end && payment.status === 'paid'
    })

    setCorte(current.reduce((a, b) => a + b.amount, 0))
    setCard(current.reduce((a, b) =>  a + b.card, 0))
    setCash(current.reduce((a, b) =>  a + b.cash, 0))
  }

  //const corteSemanal = async () => {
    //const payments = getPayments()
    //const current = payments.filter(payment => {
      //return new Date(payment.date).toLocaleDateString() === new Date().toLocaleDateString() && payment.status === 'paid'
    //}).reduce((a, b) => a + b.amount, 0 )

    //setCorte(current)
  //}

  //const corteMensual = async () => {
    //const payments = getPayments()
    //const current = payments.filter(payment => {
      //return new Date(payment.date).getMonth() === new Date().getMonth() && payment.status === 'paid'
    //})

    //setCorte(current.reduce((a, b) => a + b.amount, 0))
    //setCard(current.reduce((a, b) =>  a + b.card, 0))
    //setCash(current.reduce((a, b) =>  a + b.cash, 0))
  //}
  
  return(
    <Layout>
      <div className={styles.buttonsContainer}>
        <Button text="Generar Corte" icon={faMoneyBill} onClick={corteDiario} parameters={null}/>
        {/*
        <Button text="Corte semanal" icon={faMoneyBill} onClick={corteSemanal} parameters={null}/>
        <Button text="Corte mensual" icon={faMoneyBill} onClick={corteMensual} parameters={null}/>
        */}
      </div>
      <div className={styles.cardsContainer}>
        <InfoCard>
          <p><small>Fecha: {new Date().toLocaleString()}</small></p>
          <h2>$ {corte.toFixed(2)} MXN</h2>
          <p><strong>Tarjeta:</strong> $ {card.toFixed(2)} MXN</p>
          <p><strong>Efectivo:</strong> $ {cash.toFixed(2)} MXN</p>
        </InfoCard>
      </div>
    </Layout>
  )
}

export default Cortes
