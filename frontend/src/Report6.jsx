import React from "react";
import './Report.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import searchbar from "./images/search_black_24dp 1.png";


function Report(){
    const [data0, setdata0] = useState("All Employeement Status");
    const [data1, setdata1] = useState("All Deapartment ");
    // const [data2, setdata2] = useState("All Offices");
    const [data, setdata] = useState(true);

    const [opac, setopac] = useState("10");
    const showsearch = () => {
        setopac("0.1");
      };
      const showicon = (e) => {
        if (data) {
          setdata(false);
        } else {
          setdata(true);
          setopac("10");
        }
      };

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
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Monthly Timekeeping</p>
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
            <div
                onClick={showsearch}
                className="Atten1"
                style={{ width: "100%", marginLeft: "3%", marginTop:"2rem" }}>
                <div className="Atten" style={{ display: "flex", width: "100%" }}>
                <img
                    src={searchbar}
                    className="Atten2"
                    style={{ opacity: opac, position: "relative", marginTop: "0%" }}
                />
                <input
                    type="search"
                    placeholder="Search"
                    style={{ width: "100%", height: "46px", paddingLeft: "38px" }}
                    className="Atten3"
                    onClick={showicon}/>
                </div>
            </div>
            <div style={{display:"flex", flexDirection:"row", marginTop:"2rem", marginLeft:"13rem"}}>
                <div>
                    <input
                    id="dateRequired"
                    type="date"
                    name="From"
                    className="Report-dateinput"/>
                </div>
                <div style={{marginLeft:"3rem"}}>
                    <input
                    id="dateRequired"
                    type="date"
                    name="From"
                    className="Report-dateinput"/>
                </div>
                <div style={{marginLeft:"3rem"}}>
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "0rem",
                            marginTop: "0%",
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
                <div style={{marginLeft:"3rem"}}>
                    <Dropdown>
                        <DropdownToggle
                            variant="success"
                            id="dropdown-basic"
                            className="dropdown__status"
                            style={{
                            marginLeft: "0rem",
                            marginTop: "0%",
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
                <div style={{justifyContent:"right", textAlign:"right", marginTop:"-1rem"}}>
                    <button className="Report2-1">Download XLS</button>  
                </div>
            </div>
            <div className="Report2-2" style={{marginTop:"2rem", marginLeft:"3rem"}}>
                <div style={{display:"flex", flexDirection:"row",}}>
                    <div style={{marginLeft:"3rem"}}>
                        <p className="Report2-3">Employee</p>
                    </div>
                    <div>
                        <p className="Report2-3">Department</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{width:"160px"}}>Employment Type</p>
                    </div>
                    <div>
                        <p className="Report2-3">Paid Days Off </p>
                    </div>
                    <div>
                        <p className="Report2-3"style={{width:"160px"}}>Unpaid Days Off</p>
                    </div>
                    <div>
                        <p className="Report2-3">Working Days</p>
                    </div>
                    <div>
                        <p className="Report2-3" style={{width:"180px"}}>Actual Working Days</p>
                    </div>
                    
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"2.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>MUSKAN BHATIA</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"3.8rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Beyond Huma.....</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"5.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>Full Time</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"8.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"10.7rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>0</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"11.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 22</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"11.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 22</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"11.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 22</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"11.2rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}> 22</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"column"}}>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"11.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>22</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"11.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>22</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"11.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>22</p>
                    </div>
                    <div style={{width:"100%", justifyContent:"center", textAlign:"center", marginLeft:"11.5rem"}}>
                        <p style={{fontFamily:"inter", color:"#003666", fontSize:"14px"}}>22</p>
                    </div>
                </div>
                
                
            </div>
            </div>
            
                





        </Container>
        </div>
    );
}
export default Report;