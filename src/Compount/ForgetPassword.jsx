import { Box, Button, TextField } from "@mui/material"
import { useState } from "react"
import SendIcon from '@mui/icons-material/Send';

export const ForgetPassword = () =>{
    const[email,setEmail]= useState("")
    return <>
    <Box>
        <TextField label='email' name="email" type="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <Button variant="contained" endIcon={<SendIcon />}>send</Button>
    </Box>
    </>
}