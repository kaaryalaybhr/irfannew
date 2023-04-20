import React from "react";
import './Report.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container} from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';


function Report(){
    const [data0, setdata0] = useState("All Employeement Status");
    const [data1, setdata1] = useState("All Departments");
    const [data2, setdata2] = useState("All Employeement Types");
    const [data3, setdata3] = useState("All Offices");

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
                <Link to="/Report4" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"130px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Time Off Balance</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"130px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Time Off Schedule</p>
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
            <div style={{display:"flex", flexDirection:"row", marginTop:"1.5rem", width:"100%", marginLeft:"9rem" }}>
                <div >
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "5rem",
                            marginTop: "5%",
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
                            marginTop: "5.5%",
                            fontSize: "16px",
                            width: "15rem",
                            height:"2.5rem"
                            }}>
                            {data3}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "14rem", zIndex:5 }}>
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
                <div style={{display:"flex", flexDirection:"row", marginTop:"1.5rem"}}>
                <div
                    className="rec-drop Report-date"
                    style={{
                        position: "relative",
                        left: "0%",
                        width:"40%",
                        marginLeft: "40%",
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
                        marginLeft: "-20%",
                        height: "43px",
                    }}
                    >
                    <input
                        id="dateRequired"
                        type="date"
                        name="From"
                        className="Report-dateinput"/>
                    </div>
                    <div style={{justifyContent:"right", textAlign:"right", marginTop:"-1rem"}}>
                        <button className="Report2-1">Download XLS</button>  
                    </div>
                </div>
                
                <div className="Report2-2" style={{overflowX:"scroll"}}>
                <div style={{display:"flex", flexDirection:"row", }}>
                    <div style={{marginLeft:"0.6rem"}}>
                        <p className="Report2-3">Employee</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{marginLeft:"1rem"}}>Email Address</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{marginLeft:"1.8rem"}}>Job Title</p>
                    </div>
                    <div>
                        <p className="Report2-3">From</p>
                    </div>
                    <div>
                        <p className="Report2-3">To</p>
                    </div>
                    <div>
                        <p className="Report2-3">Type</p>
                    </div>
                    <div>
                        <p className="Report2-3">Status</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{width:"150px"}}>Employee Status</p>
                    </div>
                    <div>
                        <p className="Report2-3">Employee Type</p>
                    </div>
                    
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"1.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                   
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridulbhatia@gmail.com</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridulbhatia@gmail.com</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridulbhatia@gmail.com</p>
                    </div>

                     <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridulbhatia@gmail.com</p>
                    </div>
                    
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Admin Manager</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Admin Manager</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Admin Manager</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Admin Manager</p>
                    </div>

                    
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2022</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2022</p>
                    </div>

                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2022</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"4.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2022</p>
                    </div>

                    
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2023</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2023</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2023</p>
                    </div>

                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2023</p>
                    </div>
                    
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Sick Leave (Unpaid)</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Sick Leave (Unpaid)</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Sick Leave (Unpaid)</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.1rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Sick Leave (Unpaid)</p>
                    </div>

                   
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> REJECTED</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> REJECTED</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> REJECTED</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> APPROVED</p>
                    </div>
                    
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Resigned</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Resigned</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Resigned</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"6.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> Resigned</p>
                    </div>
                </div>
               <div style={{display:"flex", flexDirection:"column",}}>
                    <div style={{justifyContent:"center", textAlign:"center",}}>
                        <p style={{position:"relative", fontFamily:"inter", color:"#003666", fontSize:"14px", left:"11.5rem"}}>Freelancer</p>
                    </div>
                    <div style={{justifyContent:"center", textAlign:"center",}}>
                        <p style={{position:"relative", fontFamily:"inter", color:"#003666", fontSize:"14px", left:"11.5rem"}}>Full Time</p>
                    </div>
                    <div style={{justifyContent:"center", textAlign:"center",}}>
                        <p style={{position:"relative", fontFamily:"inter", color:"#003666", fontSize:"14px", left:"11.5rem"}}>Full Time</p>
                    </div>
                    <div style={{justifyContent:"center", textAlign:"center",}}>
                        <p style={{position:"relative", fontFamily:"inter", color:"#003666", fontSize:"14px", left:"11.5rem"}}>Full Time</p>
                    </div>  
               </div>
            </div>
        </div>
        </Container>
        </div>
    );
}
export default Report;