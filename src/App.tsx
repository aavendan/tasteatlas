import './App.css'
import Grid from '@mui/material/Grid2' 
import DishTable from './components/DishTable'
import Student from './components/Student'
import { useEffect, useState } from 'react'
import { type Dish } from './interface/Dish'

function App() {
  let url = "https://raw.githubusercontent.com/aavendan/datos/refs/heads/main/tasteatlas/bestdishes100-2425.json"
  
  const [dishes, setDishes] = useState<Dish[]>([]);

  useEffect(() => {
    fetch(url)
      .then(response => response.json())
      .then((data: Dish[]) => {
        setDishes(data);
      })
      .catch(error => {
        console.error("Error fetching data: ", error);
      });
  }, []);

  return (
    <Grid container spacing={5}>
        <Grid size={{ xs: 12 }}>
          <Student apellidos="Michilena Pesantes" nombres="Genesis Nohely" paralelo="1"/>
        </Grid>
        
        <Grid size={{ xs: 12 }}>
          <DishTable data={dishes}/>
        </Grid>
    </Grid>
  )
}

export default App