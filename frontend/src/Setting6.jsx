import React from "react";
import './Setting.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import b from "./images/Mask group--1.png";
import a from "./images/zoom-in 1.png";
import n from "./images/Group 2461.png";
import Qrg from "./Qrg1.js";




function Setting(){
    const [data0, setdata0] = useState("English");
    const [data1, setdata1] = useState("All Employeement Type");
    const [data2, setdata2] = useState("All Offices");

    return(
        <div>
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
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Departments</p>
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
            <div style={{display:"flex", flexDirection:"row", justifyContent:"right", textAlign:"right"}}>
                <div style={{justifyContent:"right", textAlign:"right", marginTop:"1rem", marginRight:"0rem"}}>
                    <Link to="/Setting7">
                        <button className="setting2-1" style={{width:"200px"}}><img src={b} />NEW DEPARTMENT</button>
                    </Link>
                </div>
                <div style={{marginTop:"1.2rem", position:"relative",right:"-2rem"}}>
                    <img src={a} alt="" />
                </div>
                <div style={{marginTop:"1.2rem", position:"relative",right:"-4rem"}}>
                    <img src={n} alt="" />
                </div>
            </div>
            <div style={{width:"110%"}}>
                <div style={{marginLeft:"5rem"}}>
                    <Qrg />
                </div>
            </div>
        
        
        </Container>
    </div>
    );
}
export default Setting;