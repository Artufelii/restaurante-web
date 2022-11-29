import {useState} from "react";
import {faMoneyBill} from "@fortawesome/free-solid-svg-icons"
import {Button, Layout, InfoCard} from "../components"
import { getPayments } from '../helpers'
import styles from '../styles/Cortes.module.css'

const Cortes = () => {
  const [corte, setCorte] = useState(0);
  const [cash, setCash] = useState(0);
  const [card, setCard] = useState(0);

  const corteDiario = async () => {
    const payments = await getPayments()
    const current = payments.filter(payment => {
      return new Date(payment.date).toLocaleDateString() === new Date().toLocaleDateString() && payment.status === 'paid'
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
          <h2>$ {corte}.00 MXN</h2>
          <p><strong>Tarjeta:</strong> $ {card}.00 MXN</p>
          <p><strong>Efectivo:</strong> $ {cash}.00 MXN</p>
        </InfoCard>
      </div>
    </Layout>
  )
}

export default Cortes
