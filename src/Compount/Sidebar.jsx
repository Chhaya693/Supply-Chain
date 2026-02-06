import { Box, Button, buttonClasses } from "@mui/material"
import "../CssStyle/DashBoard.css"
import "../CssStyle/Sidebar.css"
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import SummarizeIcon from '@mui/icons-material/Summarize';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import StackedLineChartIcon from '@mui/icons-material/StackedLineChart';
import QuizOutlinedIcon from '@mui/icons-material/QuizOutlined';
import ReceiptOutlinedIcon from '@mui/icons-material/ReceiptOutlined';
import ArrowBackIosNewOutlinedIcon from '@mui/icons-material/ArrowBackIosNewOutlined';
import { useState } from "react";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck';
import LocalPostOfficeOutlinedIcon from '@mui/icons-material/LocalPostOfficeOutlined';
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import AddIcCallOutlinedIcon from '@mui/icons-material/AddIcCallOutlined';
import FaxOutlinedIcon from '@mui/icons-material/FaxOutlined';
import StickyNote2OutlinedIcon from '@mui/icons-material/StickyNote2Outlined';
import DraftsOutlinedIcon from '@mui/icons-material/DraftsOutlined';
import Groups2OutlinedIcon from '@mui/icons-material/Groups2Outlined';
import AssignmentIndOutlinedIcon from '@mui/icons-material/AssignmentIndOutlined';
import RecentActorsOutlinedIcon from '@mui/icons-material/RecentActorsOutlined';
import PolylineOutlinedIcon from '@mui/icons-material/PolylineOutlined';
import TrackChangesOutlinedIcon from '@mui/icons-material/TrackChangesOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import Diversity2OutlinedIcon from '@mui/icons-material/Diversity2Outlined';
import ProductionQuantityLimitsOutlinedIcon from '@mui/icons-material/ProductionQuantityLimitsOutlined';
import CleanHandsOutlinedIcon from '@mui/icons-material/CleanHandsOutlined';
import AssignmentReturnOutlinedIcon from '@mui/icons-material/AssignmentReturnOutlined';
import ReplayCircleFilledOutlinedIcon from '@mui/icons-material/ReplayCircleFilledOutlined';
export const Sidebar = () => {
    const [open, setOpen] = useState(null);
    // const [overflow ,setOverflowy] = useState(false)
    return <>
        <Box className='nav-bar' >
            <h1 className="logo">Supply-Chain</h1>
            <ul >
                <div>
                    <li className="menu-bar" title="Dashboard">
                        <SpaceDashboardIcon className="Menu-icon"  />
                        Dashboard</li> </div>
                <div><li className="menu-bar" title="calendar">
                    <CalendarMonthIcon className="Menu-icon"  />
                    <a>calendar</a>
                </li></div>
                <div><li className="menu-bar" title="Report">
                    <SummarizeIcon className="Menu-icon"  />
                    <a>Report</a>
                </li></div>
                <div><li className="menu-bar" title="Analytics">
                    <AnalyticsIcon  className="Menu-icon"  />
                    <a>Analytics</a>
                </li></div>
                <div><li className="menu-bar" title="Sales Forecasts">
                    <AutoGraphIcon className="Menu-icon"  />

                    <a>Sales Forecasts</a>

                </li></div>
                <div onClick={() => setOpen(open === 'Activities' ? null : 'Activities')} >
                    {open ? '' : ''}<li className="menu-bar" title="Activities" >
                        <FormatListNumberedIcon className="Menu-icon"  />
                        <a>Activities</a>
                        {open === "Activities" ? <KeyboardArrowDownIcon  sx={{ marginLeft: "105px", fontSize: "25px" ,position:"fixed"}} /> : <ArrowBackIosNewOutlinedIcon sx={{ marginLeft: "105px", fontSize: "15px",position:"fixed" }} />}
                        {open === 'Activities' &&
                            <ul className="sub-Menu" >
                                <li title="Tasks"  className="sub-Menu-list" >
                                    < PlaylistAddCheckIcon  className="sub-menu-icon"   />
                                    <a>Tasks</a>
                                </li>
                                <li title='Mass Messages' className="sub-Menu-list"  >
                                    <LocalPostOfficeOutlinedIcon  className="sub-menu-icon"   />
                                    <a >Mass Messages </a></li>
                                <li title='Bulk' className="sub-Menu-list" >
                                    <QuestionAnswerOutlinedIcon className="sub-menu-icon"   />
                                    <a>Bulk</a></li>
                                <li title='Phone' className="sub-Menu-list"  >
                                    <LocalPhoneOutlinedIcon  className="sub-menu-icon"  />
                                    <a>Phone</a></li>
                                <li title='Calls' className="sub-Menu-list"  >
                                    <AddIcCallOutlinedIcon  className="sub-menu-icon"  />
                                    <a>Calls</a>

                                </li>

                                <li title='Faxes' className="sub-Menu-list"  >
                                    <FaxOutlinedIcon  className="sub-menu-icon"  />
                                    <a>Faxes</a></li>


                                <li title='Letters' className="sub-Menu-list"    >
                                    <StickyNote2OutlinedIcon className="sub-menu-icon"  />

                                    <a>Letters</a></li>
                                <li title='Emails' className="sub-Menu-list"   >
                                    <DraftsOutlinedIcon className="sub-menu-icon"  />
                                    <a>Emails</a></li>
                                <li title='Messages' className="sub-Menu-list"   >
                                    <LocalPostOfficeOutlinedIcon className="sub-menu-icon"  />
                                    <a>Messages</a></li>
                                <li title='Meetings' className="sub-Menu-list" >
                                    <Groups2OutlinedIcon className="sub-menu-icon"  />
                                    <a>Meetings</a></li>

                            </ul>
                        }
                    </li></div>
                <div onClick={() => (setOpen(open === 'Entites' ? null : "Entites"))}><li className="menu-bar" title="Entites">
                    <PolylineOutlinedIcon className="Menu-icon"  />
                    <a>Entites</a>
                    {open === "Entites" ? <KeyboardArrowDownIcon sx={{ marginLeft: "120px", fontSize: "25px"  ,position:"fixed"}} /> : <ArrowBackIosNewOutlinedIcon sx={{ marginLeft: "120px", fontSize: "15px" ,position:"fixed" }} />}
                    {open === 'Entites' &&
                        <ul className="ul-Entites" >
                            <li title='Accounts' className="list-Entites" >
                                <AssignmentIndOutlinedIcon className="sub-menu-icon"  />
                                <a>Accounts</a></li>
                            <li title='Contacts' className="list-Entites"  >
                                <RecentActorsOutlinedIcon className="sub-menu-icon"  />
                                <a>Contacts</a></li>
                        </ul>}
                </li></div>
                <div onClick={() => setOpen(open === 'Sales' ? null : 'Sales')}>
                    {open ? "" : ""}<li className="menu-bar" title="Sales">
                        <ReceiptOutlinedIcon className="Menu-icon"  />
                        <a>Sales</a>

                        {open === 'Sales' ? <KeyboardArrowDownIcon sx={{ marginLeft: "130px", fontSize: "25px"  ,position:"fixed"}} /> : <ArrowBackIosNewOutlinedIcon sx={{ marginLeft: "130px", fontSize: "15px" ,position:"fixed" }} />}
                        {open === 'Sales' &&
                            <ul className="ul-sales" >
                                <li title='Forecasts' className="list-sales"  >
                                    <StackedLineChartIcon  className="sub-menu-icon" />
                                    <a>Forecasts</a></li>
                                <li title='Sales' className="list-sales"  >
                                    <TrackChangesOutlinedIcon className="sub-menu-icon"  />
                                    <a>Sales Targets</a></li>
                                <li title='Leads' className="list-sales"  >
                                    <CollectionsBookmarkOutlinedIcon className="sub-menu-icon"  />
                                    <a>Leads</a></li>
                                <li title='Opportunities' className="list-sales"  >
                                    <Diversity2OutlinedIcon  className="sub-menu-icon" />
                                    <a>Opportunities</a></li>
                                <li title='Quotes' className="list-sales" >
                                    <ProductionQuantityLimitsOutlinedIcon  className="sub-menu-icon" />
                                    <a>Quotes</a></li>
                                <li title='Orders' className="list-sales"   >
                                    <CleanHandsOutlinedIcon className="sub-menu-icon" />
                                    <a>Orders</a></li>

                            </ul>
                        }



                    </li></div>
                <div onClick={() => setOpen(open === 'Supports' ? null : 'Supports')}><li className="menu-bar" title="Supports">
                    <QuizOutlinedIcon className="Menu-icon"  />
                    <a>Supports</a>
                    {open === "Supports" ? <KeyboardArrowDownIcon sx={{ marginLeft: "110px", fontSize: "25px"  ,position:"fixed"}} /> : <ArrowBackIosNewOutlinedIcon sx={{ marginLeft: "110px", fontSize: "15px"  ,position:"fixed"}} />}

                    {open === "Supports" &&
                        <ul className="ul-supports"  >
                            <li title='Return Order' className="list-supports" >
                                <AssignmentReturnOutlinedIcon className="sub-menu-icon"/>
                                <a>Return Order</a></li>
                            <li title='Replacement Order' className="list-supports" >
                                <ReplayCircleFilledOutlinedIcon className="sub-menu-icon"/>
                                <a>Replacement Order</a></li>
                        </ul>
                    }

                </li></div>

            </ul>
        </Box>
    </>
}