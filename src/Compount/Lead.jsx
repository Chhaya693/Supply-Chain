import { Box, Button, buttonClasses, TextField, Select, MenuItem, InputLabel,FormControl } from "@mui/material"
import "../CssStyle/DashBoard.css"
import "../CssStyle/Lead.css"
import { Sidebar } from "./Sidebar";
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';

import LocalPrintshopOutlinedIcon from '@mui/icons-material/LocalPrintshopOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import DisabledByDefaultOutlinedIcon from '@mui/icons-material/DisabledByDefaultOutlined';
import { useState } from "react";

export const Lead = () => {
    const[subject,setSubject] = useState("")
    const[FirstName,setFirstName]= useState("")
    const[LastName,setLastName]=useState("")
    const[EmailAddress,setEmailAddress]=useState("")
    const[PhoneNumber,setPhoneNumber]=useState("")
    const[JobTitle,setJobTitle]=useState("")
    const[status,setStatus]=useState("")
    const[subStatus,setSubStatus]=useState("")
    const[Currency,setCurrency]=useState("")
    const[CompanyName,setCompanyName ]=useState("")
    const[NoOfEmployees,setNoOfEmployees ]=useState("")
    const[Industry,setIndustry ]=useState("")
    const[AnnualRevenue,setAnnualRevenue ]=useState("")
    const[WebsiteUrl,setWebsiteUrl ]=useState("")
    const[SICCode,setSICCode ]=useState("")
    const[Location,setLocation ]=useState("")
    const[Source,setSource ]=useState("")
    const[SourceCampaign,setSourceCampaign ]=useState("")
    const[CampaignResponse,setCampaignResponse ]=useState("")
    const[Account,setAccount ]=useState("")
    const[Contact,setContact ]=useState("")
    const[Opportunity,setOpportunity ]=useState("")
    const[Line1,setLine1 ]=useState("")
    const[Line2,setLine2 ]=useState("")
    const[Line3,setLine3 ]=useState("")
    const[State,setState ]=useState("")
    const[City,setCity ]=useState("")
    const[Country,setCountry ]=useState("")
    const[PostCode,setPostCode ]=useState("")
    const[Owner,setOwner ]=useState("")
    const[TextArea,setTextArea ]=useState("")
    const[Active,setActive ]=useState("")
    const[CreatedBy,setCreatedBy]=useState("")
    const[CreatedOn,setCreatedOn]=useState("")
    const[ModifiedBy,setModifiedBy]=useState("")
    const[ModifiedOn,setModifiedOn]=useState("")
    const[data,setData] = useState([])
    

    const HandleLeadData = (e) =>{
        e.preventDefault()
        setData([...data,subject,FirstName,LastName,PhoneNumber,status,subStatus,Currency,CompanyName,NoOfEmployees,
            Industry,AnnualRevenue,WebsiteUrl,SICCode,Location,Source,SourceCampaign,CampaignResponse,Account,
            Contact,Line1,Line2,Line3,State,City,Country,PostCode,Owner,TextArea,Active,CreatedBy,CreatedOn,ModifiedBy,ModifiedOn,
        ])
        console.log(data)
        
    }    

    return <Box className="parent-container" >
        <Sidebar />
        <Box className='navbar-header' >
            <Box className="header" >1e
                <MenuIcon />

            </Box>
            <Box className="Header-Buttons" >

                <div ><hr />
                    <p><CollectionsBookmarkOutlinedIcon className="DashIcon" /> Lead :
                        <ListAltOutlinedIcon className="DashIcon" />
                        < span >Details</span>
                    </p>

                </div>

                <div><hr />
                    <span> <button className="light" form="leadData" type="submit"
                    >
                        <span><SaveOutlinedIcon className="addIcon" /></span>
                        <span style={{ marginBottom: "50px" }} > save</span>
                    </button>
                    </span>
                    <span>
                        <button className="light">
                            <SaveOutlinedIcon />save & close</button>
                    </span>
                    <span>
                        <button className="light"> <DisabledByDefaultOutlinedIcon />close</button>

                    </span>
                    <span style={{ padding: 4 }}>
                        <button className="light">
                            <span><LocalPrintshopOutlinedIcon className="addIcon" /></span>
                            <span> Print</span>
                        </button>
                    </span>
                </div>

            </Box>
            <Box className="dashboard-body" ><hr />

                <button className="light">Details</button>
                <button className="light">cummonations</button>

                <form  onSubmit={HandleLeadData} id="leadData">
                    <div className="lead-form">

                        <div className="section">
                            <h3>Basic</h3>

                            <TextField label="Subject" variant="standard" value={subject} onChange={(e)=>setSubject(e.target.value)} />
                            <TextField label="First name" variant="standard" value={FirstName} onChange={(e)=>setFirstName(e.target.value)}/>
                            <TextField label="Last Name" variant="standard" value={LastName} onChange={(e)=>setLastName(e.target.value)} />
                            <TextField label="Email Address" variant="standard" value={EmailAddress} onChange={(e)=>setEmailAddress(e.target.value)} />
                            <TextField label="Phone Number" variant="standard" value={PhoneNumber} onChange={(e)=>setPhoneNumber(e.target.value)}/>
                            <TextField label="Job Titile" variant="standard" />
                            <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                                <InputLabel id="demo-simple-select-standard-label">Status</InputLabel>
                                <Select
                                    labelId="demo-simple-select-standard-label"
                                    id="demo-simple-select-standard"
                                    label="status"
                                    value={status}
                                    onChange={(e)=>setStatus(e.target.value)}
                                >
                                    <MenuItem value="">
                                        <em>None</em>
                                    </MenuItem>
                                    <MenuItem value={10}>Ten</MenuItem>
                                    <MenuItem value={20}>Twenty</MenuItem>
                                    <MenuItem value={30}>Thirty</MenuItem>
                                </Select>
                            </FormControl>
                            <TextField label="Sub-Status" variant="standard" value={subStatus} onChange={(e)=>setSubStatus(e.target.value)} />
                        </div>


                        <div className="section">
                            <h3>Business</h3>

                            <TextField label="Currency " variant="standard" value={Currency} onChange={(e)=>setCurrency(e.target.value)}/>
                            <TextField label="Company Name " variant="standard" value={CompanyName} onChange={(e)=>setCompanyName(e.target.value)} />
                            <TextField label="No. Of Employees" variant="standard" value={NoOfEmployees} onChange={(e)=>setNoOfEmployees(e.target.value)}/>
                            <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }} >
                                <InputLabel id="Industry">Industry</InputLabel>
                                <Select label = "Industry" labelId="Industry"
                                    id="Industry" 
                                    value={Industry} onChange={(e)=>setIndustry(e.target.value)}>
                                    <MenuItem value={1}>1</MenuItem>
                                    <MenuItem value={2}>2</MenuItem>
                                </Select>
                            </FormControl>
                            <TextField label="Annual Revenue" variant="standard" value={AnnualRevenue} onChange={(e)=>setAnnualRevenue(e.target.value) }/>
                            <TextField label="Website URL" variant="standard" value={WebsiteUrl} onChange={(e)=>setWebsiteUrl(e.target.value) } />
                            <TextField label="SIC Code" variant="standard" value={SICCode} onChange={(e)=>setSICCode(e.target.value) }/>
                            <TextField label="Location" variant="standard" value={Location} onChange={(e)=>setLocation(e.target.value) }/>

                        </div>

                        <div className="section">
                            <h3>Source</h3>

                            <FormControl  variant="standard" sx={{ m: 1, minWidth: 120 }}>
                                <InputLabel id="source">Source</InputLabel>
                                <Select label="source" labelId="source" value={Source} onChange={(e)=>setSource(e.target.value) }>
                                    <MenuItem value={2}>1</MenuItem>
                                    <MenuItem value={3}>2</MenuItem>
                                </Select>
                            </FormControl>
                            <div>
                            <TextField label="Source Campaign" variant="standard"  value={SourceCampaign} onChange={(e)=>setSourceCampaign(e.target.value) }/></div>
                            <TextField label="Campaign Response" variant="standard" value={CampaignResponse} onChange={(e)=>setCampaignResponse(e.target.value) } />
                            <TextField label="Account" variant="standard" value={Account} onChange={(e)=>setAccount(e.target.value) } />
                            <TextField label="Contact" variant="standard" value={Contact} onChange={(e)=>setContact(e.target.value) } />
                             <TextField label="Opportunity" variant="standard" value={Opportunity} onChange={(e)=>setOpportunity(e.target.value) }/>    
                        </div>
                        <div className="section">
                            <h3>Primary Address</h3>

                           <TextField label="Line 1" variant="standard" value={Line1} onChange={(e)=>setLine1(e.target.value) }  />
                           <TextField label="Line 2" variant="standard" value={Line2} onChange={(e)=>setLine2(e.target.value) } />
                           <TextField label="Line 3" variant="standard" value={Line3} onChange={(e)=>setLine3(e.target.value) } />
                           <TextField label="city" variant="standard" value={City} onChange={(e)=>setCity(e.target.value) } />
                           <TextField label="state" variant="standard"  value={State} onChange={(e)=>setState(e.target.value) }/>
                           <TextField label="country" variant="standard" value={Country} onChange={(e)=>setCountry(e.target.value) }/>
                           <TextField label="post code" variant="standard" value={PostCode} onChange={(e)=>setPostCode(e.target.value) }/>
                        </div>
                        <div className="section">
                            <h3>Secondary Address</h3>

                           <TextField label="Line 1" variant="standard" value={Line1} onChange={(e)=>setLine1(e.target.value) }/>
                           <TextField label="Line 2" variant="standard" value={Line2} onChange={(e)=>setLine2(e.target.value) }/>
                           <TextField label="Line 3" variant="standard" value={Line3} onChange={(e)=>setLine3(e.target.value) } />
                           <TextField label="city" variant="standard" value={City} onChange={(e)=>setCity(e.target.value) }/>
                           <TextField label="state" variant="standard" value={State} onChange={(e)=>setState(e.target.value) }/>
                           <TextField label="country" variant="standard" value={Country} onChange={(e)=>setCountry(e.target.value) }/>
                           <TextField label="post code" variant="standard" value={PostCode} onChange={(e)=>setPostCode(e.target.value) }/>
                            
                        </div>
                        <div className="section">
                            <h3>Description</h3>
                            <textarea style={{width:"320px",height:"304px"}} value={TextArea} onChange={(e)=>setTextArea(e.target.value) }/>
                        </div>
                        <div className="section">
                            <h3>Admin</h3>
                            <TextField label="Owner" variant="standard" value={Owner} onChange={(e)=>setOwner(e.target.value) }/>
                            <TextField label="Active" variant="standard" value={Active} onChange={(e)=>setActive(e.target.value) } />
                            <TextField label="Created By" variant="standard" value={CreatedBy} onChange={(e)=>setCreatedBy(e.target.value) } />
                            <TextField label="Created On" variant="standard"  value={CreatedOn} onChange={(e)=>setCreatedOn(e.target.value) }/>
                            <TextField label="Modified By" variant="standard"  value={ModifiedBy} onChange={(e)=>setModifiedBy(e.target.value) }/>
                            <TextField label="Modified On" variant="standard" value={ModifiedOn} onChange={(e)=>setModifiedOn(e.target.value) }/>
                        </div>
                    </div>
                </form>


            </Box>
        </Box>




    </Box>

}