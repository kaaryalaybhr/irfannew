import React from "react";
import './Report.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import sa from './images/image 15.png'


function Report(){
    const [data0, setdata0] = useState("All Gender");
    const [data1, setdata1] = useState("All Employeement Type");
    const [data2, setdata2] = useState("All Offices");

    return(
        <div>
            <Header Reports="true" More="true"/>
            <Container style={{marginLeft:"-0.8rem"}}>
            <div className="report">    
                <Link to="/Report" style={{textDecoration:"none"}}>
                <div className="report-1" style={{width:"180px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Headcount (Point-in-time)</p>
                </div>
                </Link>
                <Link to="/Report2" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Onboarding</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Offboarding</p>
                </div>
                </Link>
                <Link to="/Report4" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"130px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Time Off Balance</p>
                </div>
                </Link>
                <Link to="/Report5" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"130px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Time Off Schedule</p>
                </div>
                </Link>
                <Link to="/Report6" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Monthly Timekeeping</p>
                </div>
                </Link>
                <Link to="/Report7" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Recruitment Pipeline</p>
                </div>
                </Link>
                <Link to="/Report8" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"160px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Employee Data Reports</p>
                </div>
                </Link>
                <Link to="/Report11" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"170px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Employee Turnover Rate</p>
                </div>
                </Link>
            </div>
            <div style={{display:"flex", flexDirection:"row", marginTop:"1.5rem", justifyContent:"center", textAlign:"center", width:"100%" }}>
                <div
                    className="rec-drop Report-date"
                    style={{
                        position: "relative",
                        left: "2%",
                        width:"40%",
                        marginLeft: "15%",
                        height: "43px",
                    }}
                    >
                    <input
                        id="dateRequired"
                        type="date"
                        name="From"
                        className="Report-dateinput"/>
                    </div>
                    <div
                    className="rec-drop Report-date"
                    style={{
                        position: "relative",
                        left: "0%",
                        width:"40%",
                        marginLeft: "5%",
                        height: "43px",
                    }}
                    >
                    <input
                        id="dateRequired"
                        type="date"
                        name="From"
                        className="Report-dateinput"/>
                    </div>
                    <div
                    className="rec-drop Report-date"
                    style={{
                        position: "relative",
                        left: "0%",
                        width:"40%",
                        marginLeft: "2rem", 
                        marginTop:"-1.6rem",
                        height: "43px",
                    }}
                    >
                    <Dropdown>
                            <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "0%",
                            // marginTop: "3.8%",
                            fontSize: "16px",
                            width: "15rem",
                            height:"2.5rem"
                            }}>
                                {data0}
                            </DropdownToggle>
                            <Dropdown.Menu style={{ marginLeft: "14rem", zIndex:5 }}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata0("Male")}
                                >
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    Male
                                    </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-2">
                                {" "}
                                <div style={{ display: "flex" }}>
                                    <h6
                                    style={{ marginLeft: "5%", marginTop: "5%" }}
                                    onClick={() => setdata0("Female")}
                                    >
                                    Female
                                    </h6>
                                </div>
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                    <div
                    className="rec-drop Report-date"
                    style={{
                        position: "relative",
                        left: "0%",
                        width:"40%",
                        marginLeft: "2.5rem", 
                        marginTop:"-1.5rem",
                        height: "43px",
                    }}
                    >
                    <Dropdown>
                            <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "0%",
                            // marginTop: "3.8%",
                            fontSize: "16px",
                            width: "15rem",
                            height:"2.5rem"
                            }}>
                                {data1}
                            </DropdownToggle>
                            <Dropdown.Menu style={{ marginLeft: "14rem", zIndex:5 }}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata1("Male")}
                                >
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    Male
                                    </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-2">
                                {" "}
                                <div style={{ display: "flex" }}>
                                    <h6
                                    style={{ marginLeft: "5%", marginTop: "5%" }}
                                    onClick={() => setdata1("Female")}
                                    >
                                    Female
                                    </h6>
                                </div>
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                    <div
                    className="rec-drop Report-date"
                    style={{
                        position: "relative",
                        left: "0%",
                        width:"40%",
                        marginLeft: "2rem", 
                        marginTop:"-1.2rem",
                        height: "43px",
                    }}
                    >
                    <Dropdown>
                            <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "0%",
                            // marginTop: "3.8%",
                            fontSize: "16px",
                            width: "12rem",
                            height:"2.5rem"
                            }}>
                                {data2}
                            </DropdownToggle>
                            <Dropdown.Menu style={{ marginLeft: "10.5rem", zIndex:5, minWidth:"7rem" }}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata2("Male")}
                                >
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    Male
                                    </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-2">
                                {" "}
                                <div style={{ display: "flex" }}>
                                    <h6
                                    style={{ marginLeft: "5%", marginTop: "5%" }}
                                    onClick={() => setdata2("Female")}
                                    >
                                    Female
                                    </h6>
                                </div>
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
           </div>
            {/* charts place  */}
            <div style={{justifyContent:"center", textAlign:"center", marginTop:"1rem", marginLeft:"13rem"}}>
                <img src={sa} style={{width:"55rem"}} />
            </div>

            <div style={{justifyContent:"right", textAlign:"right"}}>
                <button className="Report2-1">Download XLS</button>  
            </div>
            <div className="Report2-2">
                <div style={{display:"flex", flexDirection:"row", marginLeft:"2.5rem"}}>
                    <div>
                        <p className="Report2-3">Employee</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{marginLeft:"2rem"}}>Job Title</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{width:"150px"}}>Employment type</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{marginLeft:"1.2rem"}}>Department</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{marginLeft:"1.2rem"}}>Offices</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{marginLeft:"1.7rem"}}>Status</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{width:"150px", marginLeft:"1.6rem"}}>Resignation Date</p>
                    </div>
                    
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Sumit Sugathan</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Ram</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Vishal</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Kapoor</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridul Bhatia</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>HRBP Manager</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>HRBP Manager</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>HRBP Manager</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>HRBP Manager</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>HRBP Manager</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Digital Marketing</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Digital Marketing</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Digital Marketing</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Digital Marketing</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Digital Marketing</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Hum...</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Hum...</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Hum...</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Hum...</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Hum...</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> On Leave</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Active</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> On Leave</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Active</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> On Leave</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 01 Apr 2022</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 01 Apr 2022</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 01 Apr 2022</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 01 Apr 2022</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 01 Apr 2022</p>
                    </div>
                </div>
                

            </div>

        </div>
        </Container>
        </div>
    );
}
export default Report;