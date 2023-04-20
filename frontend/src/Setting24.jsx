import React from "react";
import './Setting.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import sx from './images/accept.png';
import {Row,Col} from 'react-bootstrap'
import searchbar from "./images/search_black_24dp 1.png";
import b from "./images/Mask group--1.png";

function Setting(){
    // const [data0, setdata0] = useState("All Schedule Type");
    const [data0, setdata0] = useState("All Status");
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
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Employee Groups</p>
                </div>
                </Link>
            </div>
        </Container>
        <div style={{display:"flex",flexDirection:"row", width:"100%", marginLeft:"10rem", marginTop:"1rem"}}>
                <div onClick={showsearch} style={{marginTop:"1rem"}}>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <img src={searchbar} alt="" style={{opacity: opac, top:"30%", left:"13%"}} className="setting11-2"/>
                        </div>
                        <div>
                            <input type="Search" placeholder="Search" onClick={showicon} className="setting11-3"/>
                        </div>
                    </div>
                </div>
                <div style={{marginLeft:"47%", marginTop:"-0.5rem"}}>
                <Dropdown>
                    <DropdownToggle
                        variant="success"
                        id="dropdown-basic"
                        className="dropdown__status timeoff-dropdwons-padding"
                        style={{
                        marginLeft: "-3%",
                        marginTop: "11%",
                        width: "15rem",
                        }}>
                        {data0}
                    </DropdownToggle>
                            <Dropdown.Menu style={{ marginLeft: "13rem" }}>
                                <Dropdown.Item href="#/action-1">
                                {" "}
                                <div
                                style={{ display: "flex" }}
                                onClick={() => {
                                    setdata0("Engagement");
                                }}
                                >
                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    Engagement
                                </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item
                                href="#/action-2"
                                style={{ backgroundColor: "#ffffff" }}
                                >
                                {" "}
                                <div
                                style={{ display: "flex", backgroundColor: "#FFFFFF" }}
                                onClick={() => {
                                    setdata0("Relative Funeral");
                                }}
                                >
                                <h6
                                    style={{
                                    marginLeft: "5%",
                                    marginTop: "5%",
                                    color: "#003666",
                                    }}
                                >
                                    Relative Funeral
                                </h6>
                                </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-3">
                                {" "}
                                <div
                                style={{ display: "flex" }}
                                onClick={() => {
                                    setdata0("Wedding");
                                }}
                                >
                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                    Wedding
                                </h6>
                                </div>
                                </Dropdown.Item>
                            </Dropdown.Menu>
                       </Dropdown>
                </div>
                <div >
                    <div style={{marginLeft:"5rem", marginTop:"0.7rem"}}>
                        <Link to="/Setting25">
                        <button className="setting2-1" style={{width:"200px",}}> <img src={b} style={{marginRight:"0.5rem"}}/>NEW Group</button>
                        </Link>
                    </div>
                </div>
            </div>
            <Container style={{marginLeft:"-0.8rem"}}>
                <div className="setting24-1">
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div className="report-1" style={{marginLeft:"5rem", width:"120px", marginTop:"0.8rem"}}>
                            <p style={{marginTop:"0.5rem", color:"#003666"}}>Group Name </p>
                        </div>
                        <div className="report-1" style={{marginLeft:"4rem", width:"120px", marginTop:"0.8rem"}}>
                            <p style={{marginTop:"0.5rem", color:"#003666"}}>Status </p>
                        </div>
                        <div className="report-1" style={{marginLeft:"3rem", width:"120px", marginTop:"0.8rem"}}>
                            <p style={{marginTop:"0.5rem", color:"#003666"}}>Total Employee </p>
                        </div>        
                        <div className="report-1" style={{marginLeft:"3rem", width:"120px", marginTop:"0.8rem"}}>
                            <p style={{marginTop:"0.5rem", color:"#003666"}}>Group By </p>
                        </div>
                        <div className="report-1" style={{marginLeft:"3rem", width:"120px", marginTop:"0.8rem"}}>
                            <p style={{marginTop:"0.5rem", color:"#003666"}}>Last Updated </p>
                        </div>
                        <div style={{marginLeft:"3rem", width:"120px", marginTop:"0.8rem"}}>
                            <p style={{marginTop:"0.5rem", color:"#003666"}}></p>
                        </div>
                    </div>
                    <hr />
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"4rem"}}>
                            <p>All employees (non-<br />resigned employees)</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"4rem"}}>
                            <div style={{marginLeft:"-2rem", marginTop:"0.5rem"}}>
                                <label className="switch">
                                    <input type="checkbox"/>
                                    <span className="slider round"></span>
                                </label>
                                <span style={{fontFamily:"inter", marginLeft:"1rem"}}>ACTIVE</span>
                            </div>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"6rem", marginTop:"0.5rem"}}>
                            <p>10</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"8rem", marginTop:"0.5rem"}}>
                            <p>Condition</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"5.5rem", marginTop:"0.5rem"}}>
                            <p>17 Jun 2022</p>
                        </div>
                        <div className="dropdown" style={{marginLeft:"7rem"}}>
                            <div
                                className="mysetting__button shadow-none"
                                style={{ border: "none", boxShadow: "none" }}
                                type="button"
                                id="dropdownMenuButton"
                                data-toggle="dropdown"
                                aria-haspopup="true"
                                aria-expanded="false">
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                </div>
                                <div
                                    class="dropdown-menu"
                                    aria-labelledby="dropdownMenuButton">
                                    <Link
                                    to="/Setting26"
                                    class="dropdown-item"
                                    style={{ fontFamily: "Inter" }}
                                    >
                                    Edit 
                                    </Link>
                                     
                                </div>
                            </div>
                        </div>     
                        <hr style={{marginTop:"-0.5rem"}}/>
                        <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"4rem"}}>
                            <p>Full-time employees (no<br />n-resigned employees)</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"2.5rem"}}>
                            <div style={{marginLeft:"-2rem", marginTop:"0.5rem"}}>
                                <label className="switch">
                                    <input type="checkbox"/>
                                    <span className="slider round"></span>
                                </label>
                                <span style={{fontFamily:"inter", marginLeft:"1rem"}}>ACTIVE</span>
                            </div>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"6rem", marginTop:"0.5rem"}}>
                            <p>05</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"8rem", marginTop:"0.5rem"}}>
                            <p>Condition</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"5.5rem", marginTop:"0.5rem"}}>
                            <p>17 Jun 2022</p>
                        </div>
                        <div className="dropdown" style={{marginLeft:"7rem"}}>
                            <div
                                className="mysetting__button shadow-none"
                                style={{ border: "none", boxShadow: "none" }}
                                type="button"
                                id="dropdownMenuButton"
                                data-toggle="dropdown"
                                aria-haspopup="true"
                                aria-expanded="false">
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                </div>
                                <div
                                    class="dropdown-menu"
                                    aria-labelledby="dropdownMenuButton">
                                    <Link
                                    to="/Setting26"
                                    class="dropdown-item"
                                    style={{ fontFamily: "Inter" }}
                                    >
                                    Edit 
                                    </Link>
                                     
                                </div>
                            </div>
                        </div>     
                        <hr style={{marginTop:"-0.5rem"}}/>
                        <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"4rem", marginTop:"0.5rem"}}>
                            <p>HR</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"12.5rem"}}>
                            <div style={{marginLeft:"-2rem", marginTop:"0.5rem"}}>
                                <label className="switch">
                                    <input type="checkbox"/>
                                    <span className="slider round"></span>
                                </label>
                                <span style={{fontFamily:"inter", marginLeft:"1rem"}}>ACTIVE</span>
                            </div>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"6rem", marginTop:"0.5rem"}}>
                            <p>08</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"8rem", marginTop:"0.5rem"}}>
                            <p>Employees</p>
                        </div>
                        <div style={{fontFamily:"inter", color:"#003666", marginLeft:"5rem", marginTop:"0.5rem"}}>
                            <p>17 Jun 2022</p>
                        </div>
                        <div className="dropdown" style={{marginLeft:"7rem"}}>
                            <div
                                className="mysetting__button shadow-none"
                                style={{ border: "none", boxShadow: "none" }}
                                type="button"
                                id="dropdownMenuButton"
                                data-toggle="dropdown"
                                aria-haspopup="true"
                                aria-expanded="false">
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                <div
                                    className="mysetting__dropdown"
                                    style={{
                                    background: "#003666",
                                    marginTop: "1%",
                                    height: "7.3px",
                                    width: "7.3px",}}>
                                </div>
                                </div>
                                <div
                                    class="dropdown-menu"
                                    aria-labelledby="dropdownMenuButton">
                                    <Link
                                    to="/Setting26"
                                    class="dropdown-item"
                                    style={{ fontFamily: "Inter" }}
                                    >
                                    Edit 
                                    </Link>
                                     
                                </div>
                            </div>
                        </div>     
                        <hr style={{marginTop:"-0.5rem"}}/>
              
                </div>
            </Container>

        </div>
    );
}
export default Setting;