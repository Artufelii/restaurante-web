import { useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import {Card, Layout, Nota, Button, CustomModal} from '../components'
import { compare, verifyToken } from '../helpers'
import styles from '../styles/Servicio.module.css'
import useWindowSize from '../hooks/useWindowSize';
import {SocketContext} from '../context/SocketContext';
import types from '../helpers/types';

export default function Home() {
  const { socket, mesaToUpdate } = useContext(SocketContext)
  const router = useRouter()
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
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    const decoded = verifyToken(token)

    if (!decoded) {
      localStorage.clear()
      router.push('/login')
    }
  }, [])

  useEffect(() => {
    if (!socket) return
    const onMeals = (menu) => {
      setMeals(menu)
    }
    socket.on('loading-meals', onMeals)
    socket.emit('fetch-meals')

    return () => {
      socket.off('loading-meals', onMeals)
    }
  }, [socket]);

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
                {types.map((type, i) => <Tab key={i} label={type} value={(i + 1).toString()} />)}
              </TabList>
            </Box>
            {types.map((type, i) => 
              <TabPanel key={i} value={(i + 1).toString()}>
                <div className={styles.menu}>
                  {meals
                    .filter(x => x.meal_type === type)
                    .sort(compare)
                    .map(x => <Card meal={x} agregarNota={agregarNota} key={x._id} />)
                  }
                </div>
              </TabPanel>
            )}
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
