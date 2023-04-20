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


function Setting(){
    const [text, settext] = useState("ACTIVE");
    const [clockedIn, setClockedIn] = useState(true);

    function handleClockIn() {
        setClockedIn(true);}
    function handleClockOut() {
        setClockedIn(false); }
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
                <Link to="/Setting2" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Offices</p>
                </div>
                </Link>
                <Link to="/Setting6" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Departments</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"110px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Job Titles</p>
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
            <div className="setting8-1">
                <div className="report" style={{marginTop:"-1rem"}}>    
                    <div className="report-1" style={{width:"250px"}}>
                        <p style={{marginTop:"0.6rem", color:"#003666"}}>Job Title</p>
                    </div>
                    <div className="report-1" style={{marginLeft:"5.5rem", width:"250px"}}>
                        <p style={{marginTop:"0.6rem", color:"#003666"}}>Number of Employee </p>
                    </div>
                    <div className="report-1" style={{marginLeft:"5.5rem", width:"250px"}}>
                        <p style={{marginTop:"0.6rem", color:"#003666"}}>Status</p>
                    </div>
                    <div className="report-1" style={{marginLeft:"5.5rem", width:"250px"}}>
                        <p style={{marginTop:"0.6rem", color:"#E0791B"}}>Action</p>
                    </div>
                </div>
                <hr style={{width:"96%", marginLeft:"1.5rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"3rem", fontFamily:"inter"}}>
                        <p>Account Executive</p>
                    </div>
                    <div style={{marginLeft:"19rem", fontFamily:"inter"}}>
                        <p>0</p>
                    </div>
                    <div style={{marginLeft:"16rem"}}>
                        <label className="switch" >
                            <input type="checkbox" />
                            <span className="slider round"></span>
                        </label>
                        {clockedIn ? (<span onClick={handleClockOut} className="activeb">Active</span>):
                                            (<span onClick={handleClockIn}style={{fontFamily:"inter", marginLeft:"1rem", fontSize:"16px", }}>InActive</span>)}
                        {/* <span style={{fontFamily:"inter", marginLeft:"1rem"}}>{text}</span> */}
                    </div>
                    <div style={{marginLeft:"17rem"}}>
                        <Link to="/Setting10">
                            <img src={edi} alt="" />
                        </Link>
                        <Link to="/Setting9">
                            <img src={del} alt="" style={{marginLeft:"0.5rem"}} />
                        </Link>
                    </div>
                </div>
                <hr style={{width:"96%", marginLeft:"1.5rem", marginTop:"-0.2rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"3rem", fontFamily:"inter"}}>
                        <p>Account Manager</p>
                    </div>
                    <div style={{marginLeft:"19.5rem", fontFamily:"inter"}}>
                        <p>0</p>
                    </div>
                    <div style={{marginLeft:"16rem"}}>
                        <label className="switch">
                            <input type="checkbox"/>
                            <span className="slider round"></span>
                        </label>
                        <span style={{fontFamily:"inter", marginLeft:"1rem"}}>ACTIVE</span>
                    </div>
                    <div style={{marginLeft:"17rem"}}>
                        <Link to="/Setting10">
                            <img src={edi} alt="" />
                        </Link>
                        <Link to="/Setting9">
                            <img src={del} alt="" style={{marginLeft:"0.5rem"}} />
                        </Link>
                    </div>
                </div>
                <hr style={{width:"96%", marginLeft:"1.5rem", marginTop:"-0.2rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"3rem", fontFamily:"inter"}}>
                        <p>Admin</p>
                    </div>
                    <div style={{marginLeft:"25rem", fontFamily:"inter"}}>
                        <p>0</p>
                    </div>
                    <div style={{marginLeft:"16rem"}}>
                        <label className="switch">
                            <input type="checkbox"/>
                            <span className="slider round"></span>
                        </label>
                        <span style={{fontFamily:"inter", marginLeft:"1rem"}}>INACTIVE</span>
                    </div>
                    <div style={{marginLeft:"16rem"}}>
                        <Link to="/Setting10">
                            <img src={edi} />
                        </Link>
                        <Link to="/Setting9">
                            <img src={del} style={{marginLeft:"0.5rem"}} />
                        </Link>
                    </div>
                </div>
                <hr style={{width:"96%", marginLeft:"1.5rem", marginTop:"-0.2rem"}}/>
            </div>
        </Container>
    </div>
    );
}
export default Setting;