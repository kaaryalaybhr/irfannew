import React from "react";
import './Report.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";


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
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"170px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Employee Turnover Rate</p>
                </div>
                </Link>
            </div>

            <div className="report" style={{justifyContent:"center", textAlign:"center", marginLeft:"11rem"}}>    
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{width:"180px"}}>
                    <p style={{marginTop:"0.5rem", color:"#003666"}}>Age Profile</p>
                </div>
                </Link>
                <Link to="/Report9" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"180px"}}>
                    <p style={{marginTop:"0.5rem", color:"#003666"}}>Gender Profile</p>
                </div>
                </Link>
                <Link to="/Report10" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"180px"}}>
                    <p style={{marginTop:"0.5rem", color:"#003666"}}>Employee Tenure</p>
                </div>
                </Link>
                <Link to="/Report11" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"180px"}}>
                    <p style={{marginTop:"0.5rem", color:"#E0791B"}}>Birthday</p>
                </div>
                </Link>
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

                <div className="Report2-2" style={{width:"1300px", marginLeft:"7.4rem"}}>
                    <div style={{display:"flex", flexDirection:"row", }}>
                        <div style={{marginLeft:"1.5rem"}}>
                            <p className="Report2-3" style={{width:"170px"}}>Employee</p>
                        </div>
                        <div>
                            <p className="Report2-3"style={{width:"180px"}}>Email Address</p>
                        </div>
                        <div>
                            <p className="Report2-3" style={{width:"170px"}}>Date Of Birth</p>
                        </div>
                        <div>
                            <p className="Report2-3" style={{width:"140px"}}>Age</p>
                        </div>
                        <div>
                            <p className="Report2-3"style={{width:"140px"}}>Status</p>
                        </div>
                        <div>
                            <p className="Report2-3" style={{width:"190px"}}>Employment Type</p>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{display:"flex", flexDirection:"column"}}>
                            <div style={{marginLeft:"3.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                            </div>
                            <div style={{marginLeft:"3.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                            </div>
                            <div style={{marginLeft:"3.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                            </div>
                            <div style={{marginLeft:"3.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column"}}>
                            <div style={{marginLeft:"5.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridulbhatia@gmail.com</p>
                            </div>
                            <div style={{marginLeft:"5.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridulbhatia@gmail.com</p>
                            </div>
                            <div style={{marginLeft:"5.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridulbhatia@gmail.com</p>
                            </div>
                            <div style={{marginLeft:"5.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Mridulbhatia@gmail.com</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column"}}>
                            <div style={{marginLeft:"5.8rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2022</p>
                            </div>
                            <div style={{marginLeft:"5.8rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2022</p>
                            </div>
                            <div style={{marginLeft:"5.8rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2022</p>
                            </div>
                            <div style={{marginLeft:"5.8rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>04 Apr 2022</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column"}}>
                            <div style={{marginLeft:"9.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>22</p>
                            </div>
                            <div style={{marginLeft:"9.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>22</p>
                            </div>
                            <div style={{marginLeft:"9.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>22</p>
                            </div>
                            <div style={{marginLeft:"9.5rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>22</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column"}}>
                            <div style={{marginLeft:"8.9rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Onboarding</p>
                            </div>
                            <div style={{marginLeft:"8.9rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Onboarding</p>
                            </div>
                            <div style={{marginLeft:"8.9rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Onboarding</p>
                            </div>
                            <div style={{marginLeft:"8.9rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Onboarding</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column"}}>
                            <div style={{marginLeft:"8.9rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full-Time</p>
                            </div>
                            <div style={{marginLeft:"8.9rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full-Time</p>
                            </div>
                            <div style={{marginLeft:"8.9rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full-Time</p>
                            </div>
                            <div style={{marginLeft:"8.9rem"}}>
                                <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full-Time</p>
                            </div>
                        </div>
                    </div>
                </div>


            
                





        </Container>
        </div>
    );
}
export default Report;