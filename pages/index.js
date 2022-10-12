import { useState } from 'react'
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {Card, Layout, Nota} from '../components'
import styles from '../styles/Servicio.module.css'
import image from '../nachos.jpg'
import useWindowSize from '../hooks/useWindowSize';
import {mongoConnect} from '../config/db';

export default function Home() {
  const [value, setValue] = useState('1');
  const [nota, setNota] = useState([]);
  const [meals, setMeals] = useState([
    { meal_name: 'Nachos con Arrachera', meal_price: 150, meal_image: '/nachos.jpg', meal_type: 'entradas'},
    { meal_name: 'Nachos con Chorizo', meal_price: 130, meal_image: '/nachos.jpg', meal_type: 'entradas'},
    { meal_name: 'Coca Cola', meal_price: 20, meal_image: '/nachos.jpg', meal_type: 'bebidas'},
    { meal_name: 'Negra Modelo', meal_price: 20, meal_image: '/nachos.jpg', meal_type: 'bebidas'},
    { meal_name: 'Pie de Queso con Zarzamora', meal_price: 70, meal_image: '/nachos.jpg', meal_type: 'postres'},
    { meal_name: 'Pie de Limon', meal_price: 70, meal_image: '/nachos.jpg', meal_type: 'postres'},
  ]);
  
  
  const size = useWindowSize()
  const handleChange = (e, newValue) => {
    setValue(newValue)
  }

  const agregarNota = (meal) => {
    if (nota.find(x => x.meal_name === meal.meal_name)) {
      const newNota = nota.map(x => x.meal_name === meal.meal_name
        ? ({
          ...x,
          cantidad: x.cantidad + 1,
        }) 
        : x)
      return setNota(newNota)
    }
    setNota([...nota.concat({
        ...meal,
        cantidad: 1,
      })
    ])
  }

  const eliminarPlatillo = (meal) => {
    if (meal.cantidad === 1) {
      return setNota(nota.filter(x => x.meal_name !== meal.meal_name))
    }

    const newNota = nota.map(x => x.meal_name === meal.meal_name
      ? ({
        ...x,
        cantidad: x.cantidad - 1,
      }) 
      : x)
    return setNota(newNota)
  }

  return(
    <Layout>
      <div className={styles.servicio}>
        <Box sx={{ width: size.width > 1100 ? '75%' : '65%', marginTop: '100px' }}>
          <TabContext value={value}>
            <Box sx={{ borderBottom: 1, borderColor: '#C71D1D' }}>
              <TabList 
                textColor="inherit"
                indicatorColor="secondary"                
                onChange={handleChange}
              >
                <Tab label="Entradas" value="1" />
                <Tab label="Postres" value="2" />
                <Tab label="Bebidas" value="3" />
              </TabList>
            </Box>
            <TabPanel value="1">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'entradas')
                  .map(x => <Card meal={x} agregarNota={agregarNota} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="2">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'postres')
                  .map(x => <Card meal={x} agregarNota={agregarNota} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="3">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'bebidas')
                  .map(x => <Card meal={x} agregarNota={agregarNota} />)
                }
              </div>
            </TabPanel>
          </TabContext>
        </Box>
        <div className={styles.nota}>
          <Nota nota={nota} setNota={setNota} eliminarPlatillo={eliminarPlatillo}/>
        </div>
      </div>
    </Layout>
  )
}

export const getServerSideProps = async () => {
  try {
    await mongoConnect()
  } catch (e) {
    console.log(e)
  }
}
