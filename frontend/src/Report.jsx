import React from "react";
import './Report.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import ReportPieChart from "./ReportPieChart.jsx"


function Report(){
    const [data0, setdata0] = useState("All Gender");
    const [data1, setdata1] = useState("All Employeement Type");
    const [data2, setdata2] = useState("All Offices");

    return(
        <div>
            <Header Reports="true" More="true"/>
            <div className="report">    
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{width:"180px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Headcount (Point-in-time)</p>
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



            <div className="report">
               <div>
                    <div className="report-2" style={{marginLeft:"24rem"}}>
                        <Dropdown>
                            <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "0%",
                            marginTop: "3.8%",
                            fontSize: "16px",
                            width: "12rem",
                            height:"2.5rem"
                            }}>
                                {data0}
                            </DropdownToggle>
                            <Dropdown.Menu style={{ marginLeft: "10.5rem", zIndex:5 }}>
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
                </div>   
                <div>
                    <div className="report-2" >
                        <Dropdown>
                            <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "0%",
                            marginTop: "3.8%",
                            fontSize: "16px",
                            width: "20rem",
                            height:"2.5rem"
                            }}>
                                {data1}
                            </DropdownToggle>
                            <Dropdown.Menu style={{ marginLeft: "19rem", zIndex:5 }}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata1("Account Team")}
                                >
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    Account Team
                                    </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-2">
                                {" "}
                                <div style={{ display: "flex" }}>
                                    <h6
                                    style={{ marginLeft: "5%", marginTop: "5%" }}
                                    onClick={() => setdata1("Designer")}
                                    >
                                    Designer
                                    </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-3">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata1("Developer")}
                                >
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    Developer
                                    </h6>
                                </div>
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div> 
                <div>
                    <div className="report-2" >
                        <Dropdown>
                            <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "0%",
                            marginTop: "3.8%",
                            fontSize: "16px",
                            width: "12rem",
                            height:"2.5rem"
                            }}>
                                {data2}
                            </DropdownToggle>
                            <Dropdown.Menu style={{ marginLeft: "10.5rem", zIndex:5 }}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata2("BHR CODE")}
                                >
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    BHR CODE
                                    </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-2">
                                {" "}
                                <div style={{ display: "flex" }}>
                                    <h6
                                    style={{ marginLeft: "5%", marginTop: "5%" }}
                                    onClick={() => setdata2("Mytra")}
                                    >
                                    Mytra
                                    </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-3">
                                {" "}
                                <div
                                    style={{ display: "flex" }}
                                    onClick={() => setdata2("Amazon")}
                                >
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    Amazon
                                    </h6>
                                </div>
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div> 
            </div>
            <div style={{marginLeft:"5rem"}}>
                <ReportPieChart  style={{zIndex: 5}}/>
            </div>
        </div>
    );
}
export default Report;

