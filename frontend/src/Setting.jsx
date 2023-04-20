import React from "react";
import './Setting.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import logo from "./images/L.png";
import group1 from "./images/Group.png";



function Setting(){
    const [data0, setdata0] = useState("English");
    const [clockedIn, setClockedIn] = useState(true);
    const [clockedIn1, setClockedIn1] = useState(true);
    const [clockedIn2, setClockedIn2] = useState(true);
    const [clockedIn3, setClockedIn3] = useState(true);
    const [clockedIn4, setClockedIn4] = useState(true);
    const [clockedIn5, setClockedIn5] = useState(true);

const [data2, setdata2] = useState("All Offices");
    function handleClockIn() {
        setClockedIn(true);}
    function handleClockOut() {
        setClockedIn(false); }
    function handleClockIn1() {
        setClockedIn1(true);}
    function handleClockOut1() {
        setClockedIn1(false); }
        function handleClockIn2() {
            setClockedIn2(true);}
        function handleClockOut2() {
            setClockedIn2(false); }
            function handleClockIn3() {
                setClockedIn3(true);}
            function handleClockOut3() {
                setClockedIn3(false); }
                function handleClockIn4() {
                    setClockedIn4(true);}
                function handleClockOut4() {
                    setClockedIn4(false); }
                    function handleClockIn5() {
                        setClockedIn5(true);}
                    function handleClockOut5() {
                        setClockedIn5(false); }
            
    return(
        <div>
            <Header Settings="true" More="true"/>
            <Container style={{marginLeft:"-0.8rem"}}>
            <div className="report">    
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Company Information</p>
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
            {/* Nav Bar */}

            <div className="setting">
                <div style={{position:"relative", width:"100%"}}>
                    <div>
                        <p style={{fontFamily:"gorditas", color:"#E0791B", fontSize:"20px"}}>Company Info</p>
                    </div>
                    <div style={{display:"flex", flexDirection:"row",position:"relative", width:"100%"}}>
                        <div style={{marginLeft:"2rem", FontFamily:"inter", color:"#003666",position:"relative", marginTop:"0.7rem"}}>
                            <p>Company Name <span style={{color:"red"}}>*</span></p>
                        </div>
                        <div style={{marginLeft:"3rem"}}>
                            <input type="text" placeholder="Beyond Human Resournce" className="setting2" />
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginLeft:"2rem", FontFamily:"inter", color:"#003666",position:"relative", marginTop:"4rem"}}>
                            <p>Company Logo</p>
                        </div>
                        <div className="setting3">
                            <img src={logo} alt="logo" />
                        </div>
                        <div className="setting3">
                            <label id="freeform" name="freeform"  for="file--input" style={{cursor:"pointer"}}>
                                <div className="setting4" style={{ display: "flex" }}>
                                    <img src={group1} style={{ height: "16px", width: "15px", marginTop:"0.6rem", paddingRight:"0.2rem" }} />
                                    <p style={{marginTop: "6%", color:"#000000", fontFamily:"inter"}}> Upload</p>
                                </div>
                            </label> 
                            <input type="file" id="file--input"  />
                        </div>
                    </div>
                    <p style={{marginLeft:"9rem", fontFamily:"inter", color:"#BBBBBF", marginTop:"1rem"}}>Max file size: 2MB. File format: png, jpg, jpeg. Logo <br />with transparent background is recommended.</p>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginLeft:"2rem", FontFamily:"inter", color:"#003666",position:"relative", marginTop:"1.7rem"}}>
                            <p>Company Website</p>
                        </div>
                        <div style={{marginLeft:"3rem", marginTop:"1rem"}}>
                            <input type="text" placeholder="www.beyondhumanresource.com" className="setting2" />
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginLeft:"2rem", FontFamily:"inter", color:"#003666",position:"relative", marginTop:"1.7rem"}}>
                            <p>Language</p>
                        </div>
                        <div style={{marginLeft:"6.9rem", marginTop:"0rem"}}>
                            <Dropdown>
                                <DropdownToggle
                                    variant="success"
                                    id="dropdown-basic"
                                    className="dropdown__status"
                                    style={{
                                    marginLeft: "0%",
                                    marginTop: "3.8%",
                                    fontSize: "16px",
                                    width: "34rem",
                                    height:"2.5rem", backgroundcolor:"#FFFFFF"}}>
                                    {data0}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"32rem"}}>
                                    <Dropdown.Item href="#/action-1">
                                        {" "}
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata0("Hindi")}
                                        >
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Hindi
                                            </h6>
                                        </div>
                                    </Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">
                                        {" "}
                                        <div style={{ display: "flex" }}>
                                            <h6
                                            style={{ marginLeft: "5%", marginTop: "5%" }}
                                            onClick={() => setdata0("French")}
                                            >
                                            French
                                            </h6>
                                        </div>
                                    </Dropdown.Item>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginLeft:"2rem", FontFamily:"inter", color:"#003666",position:"relative", marginTop:"1.7rem"}}>
                            <p>Contact Number</p>
                        </div>
                        <div style={{marginLeft:"3.5rem", marginTop:"1rem"}}>
                            <input type="text" placeholder="+91 9999999999" className="setting2" />
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginLeft:"2rem", FontFamily:"inter", color:"#003666",position:"relative", marginTop:"1.7rem"}}>
                            <p>Contact Email</p>
                        </div>
                        <div style={{marginLeft:"5rem", marginTop:"1rem"}}>
                            <input type="text" placeholder="hr@beyondhumanresource.com" className="setting2" />
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginLeft:"2rem", FontFamily:"inter", color:"#003666",position:"relative", marginTop:"1.7rem"}}>
                            <p>Company Overview</p>
                        </div>
                        <div style={{marginLeft:"2.5rem", marginTop:"1rem"}}>
                            <textarea className="setting2" placeholder="Overview is the most important point of the company"></textarea>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginLeft:"2rem", FontFamily:"inter", color:"#003666",position:"relative", marginTop:"7.7rem"}}>
                            <p>Social Media Links</p>
                        </div>
                        <div style={{marginLeft:"2.5rem", marginTop:"1rem"}}>
                            <div className="settingx">
                                <div style={{display:"flex", flexDirection:"row"}}>
                                    <div style={{display:"flex", flexDirection:"column"}}>
                                        <div style={{marginLeft:"2rem",marginTop:"1rem", fontFamily:"inter"}}>
                                            <p>Facebook</p>
                                        </div>
                                        <div style={{marginLeft:"2rem",marginTop:"0.2rem", fontFamily:"inter"}}>
                                            <p>Linked-in</p>
                                        </div>
                                        <div style={{marginLeft:"2rem",marginTop:"0.2rem", fontFamily:"inter"}}>
                                            <p>Naukri</p>
                                        </div>
                                        <div style={{marginLeft:"2rem",marginTop:"0.2rem", fontFamily:"inter"}}>
                                            <p>Apna Jobs</p>
                                        </div>
                                        <div style={{marginLeft:"2rem",marginTop:"0.2rem", fontFamily:"inter"}}>
                                            <p>Indeed Jobs</p>
                                        </div>
                                        <div style={{marginLeft:"2rem",marginTop:"0.2rem", fontFamily:"inter"}}>
                                            <p>Monster jobs</p>
                                        </div>
                                    </div>
                                    <div style={{display:"flex", flexDirection:"column"}}>
                                        <div style={{marginLeft:"5rem", marginTop:"1rem"}}>
                                            {clockedIn ? (<button className="butoon" onClick={()=>{handleClockOut();}}>Link</button>):
                                            (<button className="butoon1" onClick={handleClockIn}>Unlink</button>)}       
                                        </div>
                                        <div style={{marginLeft:"5rem", marginTop:"1rem"}}>
                                            {clockedIn1 ? (<button className="butoon" onClick={()=>{handleClockOut1();}}>Link</button>):
                                            (<button className="butoon1" onClick={handleClockIn1}>Unlink</button>)}       
                                        </div>
                                        <div style={{marginLeft:"5rem", marginTop:"1rem"}}>
                                            {clockedIn2 ? (<button className="butoon" onClick={()=>{handleClockOut2();}}>Link</button>):
                                            (<button className="butoon1" onClick={handleClockIn2}>Unlink</button>)}       
                                        </div>
                                        <div style={{marginLeft:"5rem", marginTop:"1rem"}}>
                                            {clockedIn3 ? (<button className="butoon" onClick={()=>{handleClockOut3();}}>Link</button>):
                                            (<button className="butoon1" onClick={handleClockIn3}>Unlink</button>)}       
                                        </div>
                                        <div style={{marginLeft:"5rem", marginTop:"1rem"}}>
                                            {clockedIn4 ? (<button className="butoon" onClick={()=>{handleClockOut4();}}>Link</button>):
                                            (<button className="butoon1" onClick={handleClockIn4}>Unlink</button>)}       
                                        </div>
                                        <div style={{marginLeft:"5rem", marginTop:"1rem"}}>
                                            {clockedIn5 ? (<button className="butoon" onClick={()=>{handleClockOut5();}}>Link</button>):
                                            (<button className="butoon1" onClick={handleClockIn5}>Unlink</button>)}       
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </Container>
        </div>
    )
}
export default Setting;