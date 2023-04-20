import React from "react";
import './Setting.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import logo from './images/1.png';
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
            <div style={{justifyContent:"center", textAlgin:"center", display:"flex", flexDirection:"row"}}>
                <Link to="/Setting18" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"15rem", width:"150px", fontFamily:"inter"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Plan Overview</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>History</p>
                </div>
                </Link>
            </div>
            <div className="setting19-1">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div className="report-1" style={{ marginTop:"0.5rem", width:"110px"}}>
                        <p style={{marginTop:"0.4rem", color:"#003666",}}>Plan</p>
                    </div>
                    <div className="report-1" style={{ marginTop:"0.5rem", width:"110px"}}>
                        <p style={{marginTop:"0.4rem", color:"#003666",}}>Status</p>
                    </div>
                    <div className="report-1" style={{ marginTop:"0.5rem", width:"120px"}}>
                        <p style={{marginTop:"0.4rem", color:"#003666",}}>Billing Cycle</p>
                    </div>
                    <div className="report-1" style={{ marginTop:"0.5rem", width:"120px"}}>
                        <p style={{marginTop:"0.4rem", color:"#003666",}}>Created Date</p>
                    </div>
                    <div className="report-1" style={{ marginTop:"0.5rem", width:"120px"}}>
                        <p style={{marginTop:"0.4rem", color:"#003666",}}>End Date</p>
                    </div>
                    <div className="report-1" style={{ marginTop:"0.5rem", width:"110px"}}>
                        <p style={{marginTop:"0.4rem", color:"#003666",}}>Notes</p>
                    </div>
                </div>
                <hr style={{marginTop:"0.5rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"3.5rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>Perform</p>
                    </div>
                    <div style={{marginLeft:"4.9rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>Trail End</p>
                    </div>
                    <div style={{marginLeft:"4rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>31 May 2022</p>
                    </div>
                    <div style={{marginLeft:"3.7rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>3 May 2022</p>
                    </div>
                    <div style={{marginLeft:"3.5rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>17 May 2022</p>
                    </div>
                    <div style={{marginLeft:"6rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>-</p>
                    </div>
                </div>
                <hr style={{marginTop:"-0.2rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"3.5rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>Engage</p>
                    </div>
                    <div style={{marginLeft:"5.2rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>Trail End</p>
                    </div>
                    <div style={{marginLeft:"4rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>31 May 2022</p>
                    </div>
                    <div style={{marginLeft:"3.7rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>3 May 2022</p>
                    </div>
                    <div style={{marginLeft:"3.5rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>17 May 2022</p>
                    </div>
                    <div style={{marginLeft:"6rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>-</p>
                    </div>
                </div>
                <hr style={{marginTop:"-0.2rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"3.5rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>Free Plan</p>
                    </div>
                    <div style={{marginLeft:"4.9rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>Active</p>
                    </div>
                    <div style={{marginLeft:"4rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p></p>
                    </div>
                    <div style={{marginLeft:"10.2rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p>22 May 2022</p>
                    </div>
                    <div style={{marginLeft:"3.5rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p></p>
                    </div>
                    <div style={{marginLeft:"6rem", fontFamily:"inter", fontWeight:"400"}}>
                        <p></p>
                    </div>
                </div>
                <hr style={{marginTop:"-0.2rem"}}/>

            </div>
            <div style={{marginTop:"2rem", marginBottom:"3rem", marginLeft:"17%"}}>
            <Col sm={12}>
            <div className="dash-1" >
                <img className="dash img-fluid" src={logo} />
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "40%",
                  }}
                >
                  <div
                    className="dash-para"
                    style={{ display: "flex", marginTop: "5%" }}
                  ><marquee width="100%" direction="Left" scrollamount="10" height="100px">
                    <p className="dash1">
                      Upgrade Your Account To <br /> Access Any Features!!
                    </p>
                    </marquee>
                    <p className="dash2">Continue to use all benefits..</p>
                  </div>
                  <div className="btn--dash " style={{marginTop:"12rem"}}>
                    {" "}
                    <Link to="/Setting20">
                    <button  className="btn-upgrade">Upgrade</button>
                    </Link>                    
                  </div>
                </div>
              </div>
              </Col>
            </div>





        </Container>
        </div>
    );
}

export default Setting;