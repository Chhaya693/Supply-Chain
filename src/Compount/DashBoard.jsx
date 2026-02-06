import { Box, Button, buttonClasses } from "@mui/material"
import "../CssStyle/DashBoard.css"
import { Sidebar } from "./Sidebar";
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import LegendToggleOutlinedIcon from '@mui/icons-material/LegendToggleOutlined';
import AddIcon from '@mui/icons-material/Add';
import LocalPrintshopOutlinedIcon from '@mui/icons-material/LocalPrintshopOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from "react";
import {  useNavigate } from "react-router-dom";
export const DashBoard = () => {
    const [menu, setMenu] = useState(false)
    
    const nav =  useNavigate()

    return <Box className="parent-container" >
        <Sidebar />
        <Box className='navbar-header' >
            <Box className="header" >1
                <MenuIcon />

            </Box>
            <Box className="Header-Buttons">
                <div ><hr />
                    <p><SpaceDashboardIcon className="DashIcon"  /> Dashboards :
                    <LegendToggleOutlinedIcon className="DashIcon" />
                    < span >Packaging Actitvities</span> 
                    </p>

                </div>

                <div><hr />
                   <span> <button className="light" onClick={() =>{
                       nav("/lead")
                       } }
                         >
                        <span><AddIcon className="addIcon" /></span>
                        <span style={{ marginBottom: "50px" }} > New</span>
                    </button>
                    </span>
                    <span style={{padding:4}}>
                    <button className="light">
                        <span><LocalPrintshopOutlinedIcon className="addIcon"  /></span>
                        <span> Print</span>
                    </button>
                   </span>
                </div>

            </Box>
            <Box className="dashboard-body" ><hr />3</Box>
        </Box>




    </Box>
}