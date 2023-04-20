import React from "react";
import './Setting.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import del from "./images/delete.png";
import edi from "./images/edit 11.png";
import logo from "./images/L.png";



function Setting(){
    const [data0, setdata0] = useState("English");
    const [data1, setdata1] = useState("All Employeement Type");
    const [data2, setdata2] = useState("All Offices");

    return(
        <div>
            <Header Settings="true" More="true"/>
            <Container style={{marginLeft:"-0.8rem"}}>
            <div className="report">    
                <Link to="/Setting" style={{textDecoration:"none"}}>
                <div className="report-1" style={{width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Company Information</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Offices</p>
                </div>
                </Link>
                <Link to="/Setting6" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Departments</p>
                </div>
                </Link>
                <Link to="/Setting8" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"110px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Job Titles</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"110px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Integrations</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Manage Fields </p>
                </div>
                </Link>
                <Link to="/Setting18" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Subscription</p>
                </div>
                </Link>
                <Link to="/Setting11" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"125px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Work Schedules</p>
                </div>
                </Link>
                <Link to="/Setting28" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Permisions</p>
                </div>
                </Link>
                <Link to="/Setting24" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Employee Groups</p>
                </div>
                </Link>
            </div>
            <div style={{justifyContent:"right", textAlign:"right", marginTop:"1rem", marginRight:"-6rem"}}>
                <Link to="/Setting5">
                    <button className="setting2-1">New Office</button>
                </Link>
            </div>
            <div className="setting2-2">
                <div className="setting2-3">
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginTop:"0.5rem", marginLeft:"0.5rem"}}>
                            <Link to="/Setting4">
                            <img src={edi} alt="" />
                            </Link>
                        </div>
                        <div style={{marginTop:"0.5rem", marginLeft:"0.5rem"}}>
                            <Link to="/Setting3">
                            <img src={del} alt="" />
                            </Link>
                        </div>
                        <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                            <p style={{fontFamily:"gorditas",color:"#E0791B"}}>Beyond Human Resource</p>
                            <hr style={{marginTop:"-0.8rem"}}/>
                            <p style={{fontFamily:"inter", color:"#003666", marginLeft:"5rem", marginTop:"-0.8rem"}}>India</p>
                        </div>  
                        <div style={{marginTop:"0rem", marginLeft:"1.5rem"}}>
                            <img src={logo} alt="" style={{width:"70px"}}/>
                        </div>                      
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p style={{fontFamily:"inter", color:"#003666", marginLeft:"0.5rem",}}>Number Of Employee</p>
                        </div>
                        <div style={{marginLeft:"12.5rem"}}>
                            <p style={{fontFamily:"inter", color:"#003666",}}>2</p>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p style={{fontFamily:"inter", color:"#003666", marginLeft:"0.5rem",}}>Timezone</p>
                        </div>
                        <div style={{marginLeft:"8rem"}}>
                            <p style={{fontFamily:"inter", color:"#003666",}}>GMT +05:30 Colombo</p>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p style={{fontFamily:"inter", color:"#003666", marginLeft:"0.5rem",}}>Contact Number</p>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p style={{fontFamily:"inter", color:"#003666", marginLeft:"0.5rem",}}>Contact Email</p>
                        </div>
                    </div>
                </div>
            </div>
        
        
        
        
        </Container>
        </div>
    )
}
export default Setting;