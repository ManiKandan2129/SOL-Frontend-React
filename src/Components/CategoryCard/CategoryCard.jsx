import React from 'react'
import './CategoryCard.css'
import Card from 'react-bootstrap/Card';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';


function CategoryCard() {
  return (
    <>
     <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 128,
          height: 128,
        },
      }}
    >
      
      <Paper elevation={3} />
      
    </Box>
    </>
  )
}

export default CategoryCard