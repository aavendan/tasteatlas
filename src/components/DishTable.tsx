import { useEffect, useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { type Dish } from '../interface/Dish';

export default function DishTable( { data } : { data: Dish[] } ) {
  let [rows, setRows] = useState<Dish[]>([]);

  let getRows = () => {
    if (rows.length) {
      return (
        rows.slice(0,10).map((row) => (
          <TableRow
            key={row.position}
            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
          >
            <TableCell component="th" scope="row">
              {row.position}
            </TableCell>
            <TableCell align="left">{row.title} ({row.subtitle})</TableCell>
            
            {/* PENDIENTE: Valores a renderizar en cada celda  */}
            <TableCell align="left">{row.country}</TableCell>
            <TableCell align="right">{row.score}</TableCell>
            <TableCell align="left">
              {row.restaurants && row.restaurants.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: '16px' }}>
                  {row.restaurants.map((restaurant, idx) => (
                    <li key={idx}>{restaurant}</li>
                  ))}
                </ul>
              ) : (
                "N/A"
              )}
            </TableCell>
            <TableCell align="left">
              {row.ingredients && row.ingredients.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: '16px' }}>
                  {row.ingredients.map((ingredient, idx) => (
                    <li key={idx}>{ingredient}</li>
                  ))}
                </ul>
              ) : (
                "N/A"
              )}
            </TableCell>
          </TableRow>
        ))
      );
    } else {
      return <TableRow><TableCell colSpan={6}>No data</TableCell></TableRow>;
    }
  };

  useEffect(() => {
    setRows(data);
  }, [data]);

  return (
    <TableContainer component={Paper}>
      <Table aria-label="simple table" sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
            <TableCell sx={{ fontWeight: 'bold' }}>Puesto</TableCell>
            <TableCell align="left" sx={{ fontWeight: 'bold' }}>Plato</TableCell>
            
            {/* PENDIENTE: Cabeceras de las columnas  */}
            <TableCell align="left" sx={{ fontWeight: 'bold' }}>País</TableCell>
            <TableCell align="right" sx={{ fontWeight: 'bold' }}>Rating</TableCell>
            <TableCell align="left" sx={{ fontWeight: 'bold' }}>Restaurantes icónicos</TableCell>
            <TableCell align="left" sx={{ fontWeight: 'bold' }}>Ingredientes</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {getRows()}
        </TableBody>
      </Table>
    </TableContainer>
  );
}