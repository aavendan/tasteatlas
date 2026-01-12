import './App.css'

import Grid from '@mui/material/Grid2' 
import DishTable from './components/DishTable'
import Student from './components/Student'

import { useState, useEffect } from 'react';

// PENDIENTE: Cree la interfaz - Hecho
import Dish from './interface/Dish'

function App() {

  let url = "https://raw.githubusercontent.com/aavendan/datos/refs/heads/main/tasteatlas/bestdishes100-2425.json"
  
  // PENDIENTE: Variable de estado y la función de modificación. - Hecho
  const [data, setData] = useState<Dish[]>([]);


  // PENDIENTE: 
  // Realizar una petición asíncrona a la URL. La respuesta es un JSON. - Hecho
  // Al recibir la respuesta, actualice la variable de estado. - Hecho
  useEffect( () => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setData(data);
      } catch (e) {
        window.alert('xd');
      }
    }
    fetchData();
  }, [url])


  return (
    <Grid container spacing={5}>

        {/* Student */}
        <Grid size={{ xs: 12 }}>

          {/* PENDIENTE: Envíe sus datos (apellidos, nombres y paralelo) como props del componente - Hecho */}
          <Student apellidos='Díaz González' nombres='Darwin Leonardo' paralelo='2'></Student>

        </Grid>
        
        {/* DishTable */}
        <Grid size={{ xs: 12 }}>

          {/* PENDIENTE: Envíe la variable de estado como prop */}
          <DishTable data={data}></DishTable>
        
        </Grid>
        
       
    </Grid>
  )
}

export default App
