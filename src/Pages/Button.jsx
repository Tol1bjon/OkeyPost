import { Button as MuiButton } from '@mui/material'
import React from 'react'

export default function Button({ text }) {
  return (
    <MuiButton sx={{borderRadius: "30px", paddingX: "30px", backgroundColor: "#00D47F", color: "white", paddingY: "15px", fontWeight: "bold", fontSize: "13px"}} variant="contained">{text}</MuiButton>
  )
}
