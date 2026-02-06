import { Box, Button, Paper, TextField ,Alert} from "@mui/material"
import { useState } from "react"
import '../CssStyle/Register.css'
import logo from '../image/supply-chain-icon-.png'
import { useNavigate } from "react-router-dom"
import { Link } from "react-router";
import axios from 'axios';



export const Register = () =>{
    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const[password2,setPassword2]=useState("")
    const [userData,setUserData] = useState()
    const navigate =useNavigate()
    const[error,setError]= useState({
        severity:"",
        massage:""
    })
    axios.post("http://127.0.0.1:8000/auth-user/register/",userData).then((res)=>{console.log(res.data)}).catch((error)=>{console.log(error)})

    const handlSubmit = (e) =>{
        e.preventDefault()
        const userData = {name,email,password,password2}
        setUserData(userData)
        setName("")
        setEmail("")
        setPassword("")
        setPassword2("")
        console.log(userData)

        if (userData.password === userData.password2){
            navigate('/login')
            setError({massage:"success", severity:"success"})
        }
        else {
            setError({massage:"error", severity:"error"})
        }
        
   


    }

    return <>
    <div className="page">
    <Box className='parentRegister'>
        <Paper className="paper"> 
    <Box component="form" onSubmit={handlSubmit} className="registerForm">
        <h2>Supply Chain </h2>
        <TextField label="name" id="name" name="name" required value={name} onChange={(e)=>setName(e.target.value)}/>
        <TextField label="email" id="email" name="email" required value={email} type="email" onChange={(e)=>setEmail(e.target.value)}/>
        <TextField label="password" id="password" name="password" required value={password} type="password" onChange={(e)=>setPassword(e.target.value)}/>
        <TextField label="password2" id="password2" name="password2" required value={password2} type="password" onChange={(e)=>setPassword2(e.target.value)}/>
        <Button type="submit" variant="contained" >register Now</Button>
        <Alert severity={error.severity}>{error.massage}</Alert>
    </Box>
    </Paper>
    <p><Link to="/login" >have you already login</Link></p>
    </Box>
    <img src={logo} alt="Company Logo" />
    </div>
    
    </>
}