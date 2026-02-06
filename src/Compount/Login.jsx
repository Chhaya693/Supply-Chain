import { Box, Button, Paper, TextField,Alert } from "@mui/material"
import { useState } from "react"
import '../CssStyle/Login.css'
import logo from '../image/supply-chain-icon-.png'
import { Link, useNavigate } from "react-router";
import axios from "axios";


export const Login = () =>{
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")
    const[userData ,setUserData] = useState()
    const [error ,setError] = useState({
        severity:"",
        massage :""
    })
    const navigate=useNavigate()
    
    const handleLogin = (e) =>{
        e.preventDefault()
        const userData = {email,password}
        setUserData(userData)
        console.log(userData)
        axios.post("http://127.0.0.1:8000/auth-user/login/",userData)
        .then((res)=>{
            console.log(res.data)
            // console.log(res.data.userData.email)
           if (res.status === 200) {
          console.log(res.data.email);
          setError({severity:"success",massage:"successfully Login"})
          navigate("/dashboard");}

        }).catch((err)=>{console.log(err)
            setError({severity:"error",massage:"invalid data"})
        })
        
        

    }
    return <>
    <div>
    <Box className="Login">
    <Paper className="Paper">
    <Box className='LoginBox'  onSubmit={handleLogin} component='form'>
    <h2>Login page</h2>
    <TextField label='email' id="email" name="email" type="email" required value={email} onChange={(e)=>setEmail(e.target.value)}/>
    <TextField label='password' id="password" name="password" type="password" required value={password} onChange={(e)=>setPassword(e.target.value)}/>
    <Button variant="contained" type="submit">Login</Button>
    <Alert severity={error.severity}>{error.massage}</Alert>
    <p><Link to="/forgetpasswor">Forgot password?</Link></p>
    </Box>
    </Paper>
    
    </Box>
    <img src={logo} alt="Company Logo" />
    </div>

    </>
}