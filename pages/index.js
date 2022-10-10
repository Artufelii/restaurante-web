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

export default function Home() {
  const [value, setValue] = useState('1');
  const size = useWindowSize()
  const handleChange = (e, newValue) => {
    setValue(newValue)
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
                <Tab label="Platillos" value="1" />
                <Tab label="Postres" value="2" />
                <Tab label="Bebidas" value="3" />
              </TabList>
            </Box>
            <TabPanel value="1">
              <div className={styles.menu}>
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
              </div>
            </TabPanel>
            <TabPanel value="2">
              <div className={styles.menu}>
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
              </div>
            </TabPanel>
            <TabPanel value="3">
              <div className={styles.menu}>
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
                <Card url={image} title="Nachos con Arrechera" />
              </div>
            </TabPanel>
          </TabContext>
        </Box>
        <div className={styles.nota}>
          <Nota />
        </div>
      </div>
    </Layout>
  )
}

