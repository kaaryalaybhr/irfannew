import React from "react";
import './Report.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";


function Report(){
    const [data0, setdata0] = useState("All Type");
    const [data1, setdata1] = useState("All Status");
    const [data2, setdata2] = useState("All Employeement Status");
    const [data3, setdata3] = useState("All Employeement Type");
    const [data4, setdata4] = useState("All Departments");
    const [data5, setdata5] = useState("All Job Titles");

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
                <Link to="/Report3" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Offboarding</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"130px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Time Off Balance</p>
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
            <div style={{display:"flex", flexDirection:"row", marginTop:"1.5rem", width:"100%" }}>
                <div >
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "5rem",
                            marginTop: "5.5%",
                            fontSize: "16px",
                            width: "10rem",
                            height:"2.5rem"
                            }}>
                            {data0}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "9rem", zIndex:5 }}>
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
                <div >
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2.5rem",
                            marginTop: "5.5%",
                            fontSize: "16px",
                            width: "10rem",
                            height:"2.5rem"
                            }}>
                            {data1}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "9rem", zIndex:5 }}>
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
                <div >
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2.5rem",
                            marginTop: "3.8%",
                            fontSize: "16px",
                            width: "15rem",
                            height:"2.5rem"
                            }}>
                            {data2}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "14rem", zIndex:5 }}>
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
                <div >
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2.5rem",
                            marginTop: "4.2%",
                            fontSize: "16px",
                            width: "14rem",
                            height:"2.5rem"
                            }}>
                            {data3}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "13rem", zIndex:5 }}>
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
                <div >
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2.5rem",
                            marginTop: "5%",
                            fontSize: "16px",
                            width: "11rem",
                            height:"2.5rem"
                            }}>
                            {data4}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "10rem", zIndex:5 }}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata4("Male")}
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
                                    onClick={() => setdata4("Female")}
                                    >
                                    Female
                                    </h6>
                                </div>
                                </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
                <div >
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "2.5rem",
                            marginTop: "5%",
                            fontSize: "16px",
                            width: "12rem",
                            height:"2.5rem"
                            }}>
                            {data5}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "11rem", zIndex:5, minWidth:"7rem"}}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata5("Male")}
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
                                    onClick={() => setdata5("Female")}
                                    >
                                    Female
                                    </h6>
                                </div>
                                </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
            </div>
            <div style={{justifyContent:"right", textAlign:"right"}}>
                <button className="Report2-1">Download XLS</button>  
            </div>
            <div className="Report2-2">
                <div style={{display:"flex", flexDirection:"row",}}>
                    <div style={{marginLeft:"0.6rem"}}>
                        <p className="Report2-3">Employee</p>
                    </div>
                    <div>
                        <p className="Report2-3">Department</p>
                    </div>
                    <div>
                        <p className="Report2-3">Offices</p>
                    </div>
                    <div>
                        <p className="Report2-3">Type</p>
                    </div>
                    <div>
                        <p className="Report2-3">Entitlement</p>
                    </div>
                    <div>
                        <p className="Report2-3">Carry Over</p>
                    </div>
                    <div>
                        <p className="Report2-3">Requested</p>
                    </div>
                    <div>
                        <p className="Report2-3">Balance</p>
                    </div>
                    
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Engagement</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Engagement</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Engagement</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Engagement</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Engagement</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>1</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>1</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>1</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>1</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"7.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>1</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"9.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"9.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"9.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"9.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"9.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 0</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 1</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 1</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 1</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 1</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 1</p>
                    </div>
                </div>
                
            </div>
        </div>
        </Container>
        </div>
    );
}
export default Report;