import { useContext, useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {Card, Layout, Nota, Button, CustomModal} from '../components'
import { compare } from '../helpers'
import styles from '../styles/Servicio.module.css'
import useWindowSize from '../hooks/useWindowSize';
import {SocketContext} from '../context/SocketContext';

export default function Home() {
  const { socket, mesaToUpdate } = useContext(SocketContext)
  const [value, setValue] = useState('1');
  const [hidden, setHidden] = useState(false);
  const [nota, setNota] = useState([]);
  const [meals, setMeals] = useState([]);
  const [cantidad, setCantidad] = useState(0);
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
      setCantidad(cantidad + 1)
      return setNota(newNota)
    }
    setCantidad(cantidad + 1)
    setNota([...nota.concat({
        ...meal,
        cantidad: 1,
        status: 'pending'
      })
    ])
  }

  const eliminarPlatillo = (meal) => {
    if (meal.cantidad === 1) {
      setCantidad(cantidad - 1)
      return setNota(nota.filter(x => x.meal_name !== meal.meal_name))
    }

    const newNota = nota.map(x => x.meal_name === meal.meal_name
      ? ({
        ...x,
        cantidad: x.cantidad - 1,
      }) 
      : x)
    setCantidad(cantidad - 1)
    return setNota(newNota)
  }

  const finalizarOrden = () => {
    setHidden(!hidden)
  }

  useEffect(() => {
    socket.on('loading-meals', (menu) => {
      setMeals(menu)
    })
  }, []);

  useEffect(() => {
    if (mesaToUpdate.pedido) {
      setNota(mesaToUpdate.pedido)
    }
  }, [])

  return(
    <Layout>
      <div className={styles.servicio}>
        <Box sx={{ width: size.width > 1100 ? '75%' : size.width < 900 ? '100%' : '65%', marginTop: '130px' }}>
          <TabContext value={value}>
            <Box sx={{ borderBottom: 1, borderColor: '#C71D1D' }}>
              <TabList 
                textColor="inherit"
                variant="scrollable"
                scrollButtons="auto"
                indicatorColor="secondary"                
                onChange={handleChange}
              >
                <Tab label="Entradas" value="1" />
                <Tab label="Pastas" value="2" />
                <Tab label="Ensaladas" value="3" />
                <Tab label="Tacos y Gringas" value="4" />
                <Tab label="Hamburguesas y Hot Dogs" value="5" />
                <Tab label="Bagettes" value="6" />
                <Tab label="Snacks" value="7" />
                <Tab label="Platillos" value="8" />
                <Tab label="Cortes" value="9" />
                <Tab label="Bebidas" value="10" />
              </TabList>
            </Box>
            <TabPanel value="1">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'entrada')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="2">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'pastas')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="3">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'ensaladas')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="4">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'tacos y gringas')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="5">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'hamburgesas hot dogs')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="6">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'baguetts')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="7">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'snacks')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="8">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'platillos')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="9">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'cortes')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
            <TabPanel value="10">
              <div className={styles.menu}>
                {meals
                  .filter(x => x.meal_type === 'bebidas')
                  .sort(compare)
                  .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                }
              </div>
            </TabPanel>
          </TabContext>
        </Box>
        <div className={styles.nota}>
          {size.width < 900 
            ? <>
                {cantidad > 0 
                  ? <p className={styles.platillos}>{cantidad > 9 
                      ? '+9' 
                      : cantidad}
                    </p>
                  : null
                }
                <Button text="Revisar Orden" onClick={finalizarOrden} parameters={null} />
              </>
            : <Nota
              nota={nota}
              setNota={setNota}
              eliminarPlatillo={eliminarPlatillo}
              setCantidad={setCantidad}
            />
          }
        </div>
        <CustomModal state={hidden} handleClose={finalizarOrden}>
          <Nota
            nota={nota}
            setNota={setNota}
            eliminarPlatillo={eliminarPlatillo}
            setCantidad={setCantidad}
          />
        </CustomModal>
      </div>
    </Layout>
  )
}
