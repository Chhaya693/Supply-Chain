import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Register } from './Compount/Register'
import { Login } from './Compount/Login'
import {BrowserRouter,Routes ,Route} from "react-router-dom"
import { ForgetPassword } from './Compount/ForgetPassword'
import { DashBoard } from './Compount/DashBoard'
import { Lead } from './Compount/lead'

function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
      < Route path='/' element={<Register/>}/>
      
      < Route path='/login' element={<Login/>}/>
      <Route path='/forgetpasswor' element={<ForgetPassword/>}/>
      <Route path='/dashboard' element={<DashBoard/>}/>
      <Route path='/lead' element={<Lead/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
