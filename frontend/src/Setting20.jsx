import React from "react";
import './Setting.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import right from './images/accept.png';
import {Row,Col} from 'react-bootstrap'
import searchbar from "./images/search_black_24dp 1.png";
import b from "./images/Mask group--1.png";

function Setting(){
    const [data0, setdata0] = useState("All Schedule Type");
    const [data1, setdata1] = useState("All Status");
    const [data2, setdata2] = useState("All Offices");
    const [text, settext] = useState("ACTIVE");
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
        <div style={{overflow:'hidden', width:"100%"}}>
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
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Subscription</p>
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
            <div style={{justifyContent:"center", textAlign:"center", marginLeft:"8rem", fontFamily:"gorditas", fontWeight:"800",color:"#003666", fontSize:"22px"}}>
                <p style={{marginTop:"1rem"}}>Pick A Plan</p>
            </div>
            <div style={{marginLeft:"78rem"}}>
                <div style={{display:"flex", dlexDirection:"row", fontFamily:"gorditas", color:"#003666"}}>
                <span>Monthly</span>
                    <div style={{marginLeft:"1rem", marginRight:"1rem"}}>
                        <label className="switch">
                            <input type="checkbox"/>
                            <Link to="/Setting21">
                            <span className="slider round"></span>
                            </Link>
                        </label>
                    </div>
                <span>Annual</span>
                </div>
            </div>
            </Container>
            <div className="setting20-2">
                <div className="setting20-1" style={{marginLeft:"8rem"}}>
                    <p style={{justifyContent:"center", textAlign:"center", fontFamily:"Gorditas",color:"#E0791B", marginTop:"0.5rem"}}>Essentials</p>
                    <p style={{marginLeft:"2rem"}}>Start centralizing and automating your Core HR operations.</p>
                    <p style={{justifyContent:"center", textAlign:"center", fontFamily:"Gorditas",color:"#E0791B", marginTop:"0.5rem"}}>$3 / employee / month</p>
                    <p style={{marginLeft:"2rem"}}><img src={right} alt="" style={{width:"15px", marginRight:"1rem"}} />Core HR</p>
                    <p style={{marginLeft:"4rem"}}>▸ Employee Records</p>
                    <p style={{marginLeft:"4rem"}}>▸ News & Company Documents</p>
                    <p style={{marginLeft:"4rem"}}>▸ Payroll & Payslip</p>
                    <p style={{marginLeft:"2rem"}}><img src={right} alt="" style={{width:"15px", marginRight:"1rem"}} />Time Off & Attendance</p>
                    <p style={{marginLeft:"2rem"}}><img src={right} alt="" style={{width:"15px", marginRight:"1rem"}} />Remote Onboarding</p>
                    <p style={{marginLeft:"2rem"}}><img src={right} alt="" style={{width:"15px", marginRight:"1rem"}} />Recruitment</p>
                    <p style={{marginLeft:"2rem"}}><img src={right} alt="" style={{width:"15px", marginRight:"1rem"}} />Mobile App (Employee Self-Services)</p>
                    <p style={{marginLeft:"2rem"}}><img src={right} alt="" style={{width:"15px", marginRight:"1rem"}} />Integration</p>                    
                </div>
                <div className="setting20-1">
                    <p style={{justifyContent:"center", textAlign:"center", fontFamily:"Gorditas",color:"#E0791B", marginTop:"0.5rem"}}>Perform</p>
                    <p style={{marginLeft:"2rem"}}>Start enabling your employees’ perfomance across agile teams.</p>
                    <p style={{justifyContent:"center", textAlign:"center", fontFamily:"Gorditas",color:"#E0791B", marginTop:"0.5rem"}}>$4 / employee / month</p>
                    <p style={{marginLeft:"2rem"}}>Essentials plan, plus Performance Enablement features</p>
                    <p style={{marginLeft:"2rem"}}>▸ Self Reviews</p>
                    <p style={{marginLeft:"2rem"}}>▸ Org-based Reviews</p>
                    <p style={{marginLeft:"2rem"}}>▸ Project-based Reviews</p>                   
                    <p style={{marginLeft:"2rem"}}>▸ Automated Review Schedule</p>                   
                    <p style={{marginLeft:"2rem"}}>▸ Built-in Review Templates</p>                   
                </div>
                <div className="setting20-1">
                    <p style={{justifyContent:"center", textAlign:"center", fontFamily:"Gorditas",color:"#E0791B", marginTop:"0.5rem"}}>Engage</p>
                    <p style={{marginLeft:"2rem"}}>Start building an engaging and distributed work culture.</p>
                    <p style={{justifyContent:"center", textAlign:"center", fontFamily:"Gorditas",color:"#E0791B", marginTop:"0.5rem"}}>$6 / employee / month</p>
                    <p style={{marginLeft:"2rem"}}>Perform plan, plus Employee Engagement features</p>
                    <p style={{marginLeft:"2rem"}}>▸ Peer Feedback & Recognition</p>
                    <p style={{marginLeft:"2rem"}}>▸ Polls & Pulse Surveys</p>
                    <p style={{marginLeft:"2rem"}}>▸ Company Social Feed</p> 
                    <p style={{marginLeft:"2rem"}}>▸ Interest Groups</p>                   
                    <p style={{marginLeft:"2rem"}}>▸ Instant Messages</p>                   
                </div>
            </div>
            <div style={{display:'flex', flexDirection:"row", marginBottom:"2rem"}}>
                                <div style={{marginTop:"0rem", marginLeft:"15rem", marginBottom:"2rem"}}>
                                    <Link to="/Setting22">
                                        <button className="setting3-3">Pick A Plan</button>
                                    </Link>
                                </div>
                                <div style={{marginTop:"0rem",marginLeft:"29rem"}}>
                                    <Link to="/Setting22">
                                        <button className="setting3-3">Pick A Plan</button>
                                    </Link>
                                </div>
                                <div style={{marginTop:"0rem",marginLeft:"27rem"}}>
                                    <Link to="/Setting22">
                                        <button className="setting3-3">Pick A Plan</button>
                                    </Link>
                                </div>
                            </div>  
        {/* </Container> */}
        </div>
    );
}
export default Setting;