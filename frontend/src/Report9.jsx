import React from "react";
import './Report.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import ReportPieChart from "./ReportPieChart.jsx"


function Report(){
    const [data0, setdata0] = useState("All Employeement Status");
    const [data1, setdata1] = useState("All Departments");
    const [data2, setdata2] = useState("All Teams");
    const [data3, setdata3] = useState("All Offices");


    return(
        <div>
            <Header Reports="true" More="true"/>
            <Container style={{marginLeft:"-0.8rem "}}>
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
                <Link to="/Report3" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Offboarding</p>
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
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"160px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Employee Data Reports</p>
                </div>
                </Link>
                <Link to="/Report11" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"170px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Employee Turnover Rate</p>
                </div>
                </Link>
            </div>
            <div className="report" style={{justifyContent:"center", textAlign:"center", marginLeft:"11rem"}}>    
                <Link to="/Report8" style={{textDecoration:"none"}}>
                <div className="report-1" style={{width:"180px"}}>
                    <p style={{marginTop:"0.5rem", color:"#003666"}}>Age Profile</p>
                </div>
                </Link>
                <Link to="/Report9" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"180px"}}>
                    <p style={{marginTop:"0.5rem", color:"#E0791B"}}>Gender Profile</p>
                </div>
                </Link>
                <Link to="/Report10" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"180px"}}>
                    <p style={{marginTop:"0.5rem", color:"#003666"}}>Employee Tenure</p>
                </div>
                </Link>
                <Link to="/Report11" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"180px"}}>
                    <p style={{marginTop:"0.5rem", color:"#003666"}}>Birthday</p>
                </div>
                </Link>
            </div>
            <div style={{display:"flex", flexDirection:"row"}}>
                <div style={{marginTop:"2rem", marginLeft:"2rem"}}>
                    <input
                        id="dateRequired"
                        type="date"
                        name="From"
                        className="Report-dateinput"/>
                </div>
                <div style={{marginTop:"2rem", marginLeft:"2rem"}}>
                    <input
                        id="dateRequired"
                        type="date"
                        name="From"
                        className="Report-dateinput"/>
                </div>
                <div style={{marginTop:"0.3rem", marginLeft:"0rem"}}>
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2rem",
                            // marginTop: "5%",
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
                <div style={{marginTop:"0.7rem", marginLeft:"0rem"}}>
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2.5rem",
                            // marginTop: "5.5%",
                            fontSize: "16px",
                            width: "11rem",
                            height:"2.5rem"
                            }}>
                            {data1}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "10rem", zIndex:5 }}>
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
                <div style={{marginTop:"0.8rem", marginLeft:"0rem"}}>
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2.5rem",
                            // marginTop: "5.5%",
                            fontSize: "16px",
                            width: "10rem",
                            height:"2.5rem"
                            }}>
                            {data2}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "9rem", zIndex:5 }}>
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
                <div style={{marginTop:"0.3rem", marginLeft:"0rem"}}>
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2.5rem",
                            // marginTop: "5.5%",
                            fontSize: "16px",
                            width: "15rem",
                            height:"2.5rem"
                            }}>
                            {data3}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "8rem", zIndex:5 }}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata3("Male")}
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
                                    onClick={() => setdata3("Female")}
                                    >
                                    Female
                                    </h6>
                                </div>
                                </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </div>
            <div style={{justifyContent:"center", textAlign:"center", marginLeft:"17rem"}}>
                <ReportPieChart />
            </div>
                <div style={{justifyContent:"right", textAlign:"right", marginTop:"-5rem"}}>
                    <button className="Report2-1">Download XLS</button>  
                </div>
            <div className="Report2-2">
                <div style={{display:"flex", flexDirection:"row", }}>
                    <div style={{marginLeft:"0.6rem",}}>
                        <p className="Report2-3" style={{width:"200px"}}>Employee Name</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{marginLeft:"1rem", width:"200px"}}>Email Address</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{marginLeft:"1.8rem", width:"200px"}}>Employee Status</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{width:"200px"}}>Department</p>
                    </div>
                    <div>
                        <p className="Report2-3"style={{width:"190px"}}>Job title</p>
                    </div>
                    <div>
                        <p className="Report2-3"style={{width:"150px"}}>Gender</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.6rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>Muskan Bhatia</p>
                        </div>
                         
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.6rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>Muskan Bhatia</p>
                        </div>
                          
                    </div>
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7.5rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>hr@beyondhum...</p>
                        </div>
                         
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7.5rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>hr@beyondhum...</p>
                        </div>
                         
                    </div>
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"9rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>Active</p>
                        </div>
                         
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"9.5rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>Onboarding</p>
                        </div>
                         
                    </div>
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.3rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>Beyond Human Resource</p>
                        </div>
                         
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.3rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>HR</p>
                        </div>
                         
                    </div>
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>CEO / Owner / Founder</p>
                        </div>
                         
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.2rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>HR Specialist</p>
                        </div>
                         
                    </div>
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.8rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>Female</p>
                        </div>
                        <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.8rem"}}>
                            <p style={{fontFamily:"inter", color:"#000000", fontSize:"14px"}}>Female</p>
                        </div>
                    </div>
                </div>
            </div>
            
                





        </Container>
        </div>
    );
}
export default Report;