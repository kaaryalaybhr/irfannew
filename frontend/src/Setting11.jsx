import React from "react";
import './Setting.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import del from "./images/delete.png";
import edi from "./images/edit 11.png";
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
                <Link to="/Setting18" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"1.5rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Subscription</p>
                </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"125px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Work Schedules</p>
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
            </Container>
            <div style={{display:"flex",flexDirection:"row", marginTop:"1rem"}}>
                <div onClick={showsearch} style={{marginTop:"1rem",backgroundColor:"orange",height:"33rem",borderWidth:"2rem",}}>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <img src={searchbar} alt="" style={{opacity: opac}} className="setting11-2"/>
                        </div>
                        <div>
                            <input type="Search" placeholder="Search" onClick={showicon} className="setting11-3"/>
                        </div>
                    </div>
                </div>
                <div style={{marginLeft:"45rem", marginTop:"-0.5rem"}}> 
                    <Dropdown>
                        <DropdownToggle variant="success" id="dropdown-basic" className="dropdown__status timeoff-dropdwons-padding"
                            style={{marginLeft: "-3%",marginTop: "11%",width: "14rem", }}>
                            {data0}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "13rem" }}>
                            <Dropdown.Item href="#/action-1">{" "}
                                <div style={{ display: "flex" }} onClick={() => {setdata0("Engagement");}}>
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>Engagement</h6>
                                </div>
                            </Dropdown.Item>
                            <Dropdown.Item href="#/action-2"style={{ backgroundColor: "#ffffff" }}>{" "}
                                <div style={{ display: "flex", backgroundColor: "#FFFFFF" }} onClick={() => {setdata0("Relative Funeral");}}>
                                    <h6 style={{marginLeft: "5%",marginTop: "5%",color: "#003666",}}>Relative Funeral</h6>
                                </div>
                            </Dropdown.Item>
                            <Dropdown.Item href="#/action-2"style={{ backgroundColor: "#ffffff" }}>{" "}
                                <div style={{ display: "flex", backgroundColor: "#FFFFFF" }} onClick={() => {setdata0("Relative Funeral");}}>
                                    <h6 style={{marginLeft: "5%",marginTop: "5%",color: "#003666",}}>XYZ</h6>
                                </div>
                            </Dropdown.Item>  
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
                <div style={{marginLeft:"4%", marginTop:"-0.5rem"}}> 
                    <Dropdown>
                        <DropdownToggle variant="success" id="dropdown-basic" className="dropdown__status timeoff-dropdwons-padding"
                            style={{marginLeft: "-3%",marginTop: "11%",width: "14rem", }}>
                            {data1}
                        </DropdownToggle>
                        <Dropdown.Menu style={{ marginLeft: "13rem" }}>
                            <Dropdown.Item href="#/action-1">{" "}
                                <div style={{ display: "flex" }} onClick={() => {setdata1("Engagement");}}>
                                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>Engagement</h6>
                                </div>
                            </Dropdown.Item>
                            <Dropdown.Item href="#/action-2" style={{ backgroundColor: "#ffffff" }}>{" "}
                                <div style={{ display: "flex", backgroundColor: "#FFFFFF" }} onClick={() => {setdata1("Relative Funeral");}}>
                                    <h6 style={{marginLeft: "5%",marginTop: "5%",color: "#003666",}}>Relative Funeral</h6>
                                </div>
                            </Dropdown.Item>
                            <Dropdown.Item href="#/action-2" style={{ backgroundColor: "#ffffff" }}>{" "}
                                <div style={{ display: "flex", backgroundColor: "#FFFFFF" }} onClick={() => {setdata1("Relative Funeral");}}>
                                    <h6 style={{marginLeft: "5%",marginTop: "5%",color: "#003666",}}>XYZ</h6>
                                </div>
                            </Dropdown.Item>  
                        </Dropdown.Menu>
                    </Dropdown>
                </div>
                <div style={{marginLeft:"3%", marginTop:"0.7rem"}}>
                    <Link to="/Setting16">
                        <button className="setting2-1" style={{width:"200px"}}> <img src={b} style={{marginRight:"0.5rem"}}/>NEW SCHEDULE</button>
                    </Link>
                </div>
            </div>
            <Container style={{marginLeft:"-0.8rem"}}>
            <div className="setting11-4" style={{marginLeft:"9rem", fontSize:"14px", marginTop:"2rem" }}>
                  <div style={{display:"flex", flexDirection:"row"}}>    
                        <div className="Employee6-12" style={{marginLeft:"30rem", fontSize:"16px", marginBottom:"0.7rem", fontWeight:"800"}}>
                            <span> 
                            Mon-Fri, Duration 40 hours/week
                            </span>
                        </div>
                        <div style={{marginLeft:"25rem",marginTop:"1rem"}}>
                                <div className="dropdown">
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
                                                width: "7.3px",
                                            }}>
                                        </div>
                                        <div
                                        className="mysetting__dropdown"
                                        style={{
                                            background: "#003666",
                                            marginTop: "1%",
                                            marginTop: "1%",
                                            height: "7.3px",
                                            width: "7.3px",
                                        }}
                                        ></div>
                                        <div
                                        className="mysetting__dropdown"
                                        style={{
                                            background: "#003666",
                                            marginTop: "1%",
                                            height: "7.3px",
                                            width: "7.3px",
                                        }}
                                        ></div>
                                    </div>
                                    <div
                                        class="dropdown-menu"
                                        aria-labelledby="dropdownMenuButton">
                                        <Link
                                        to="/Setting12"
                                        class="dropdown-item"
                                        style={{ fontFamily: "Inter" }}
                                        >
                                        Duplicate
                                        </Link>
                                        <Link
                                        to="/Setting14"
                                        class="dropdown-item"
                                        style={{ fontFamily: "Inter" }}
                                        >
                                        Edit 
                                        </Link>
                                        <Link
                                        to="/Setting15"
                                        class="dropdown-item"
                                        style={{ fontFamily: "Inter" }}
                                        >
                                        Delete
                                        </Link>
                                    </div>
                            </div>
                        </div>
                        
                  </div> 
                  <div style={{display: "flex",flexDirection: "row",width: "100%",}}>
                  <div class="form-group" style={{display: "flex",flexDirection: "column",width: "50%",}}>
                    <span className="setting11-5">
                    STANDARD WORKING HOURS/DAY
                    </span>
                    <span className="setting11-5">
                    EFFECTIVE FROM
                    </span>
                    <span className="setting11-5">
                    SCHEDULE TYPE
                            </span>
                    <span className="setting11-5">
                    TOTAL WORKING HOURS/WEEK
                    </span>
                    <span className="setting11-5">
                    DAILY WORKING HOURS
                    </span>
                  </div>
            <div
              class="form-group"
              style={{
               display: "flex",
                flexDirection: "column",
                width: "50%",}}>
                  <span className="setting11-6">
                 8H 00M
                  </span>
                  <span className="setting11-6">
                  01 Jan 2000
                  </span>
                  <span className="setting11-6">
                  DURATION-BASED
                  </span>
                  <span className="setting11-6">
                  40H 00M
                  </span>
                  <span className="setting11-6">
                  MONDAY
                  </span>
                  <span className="setting11-6">
                  TUESDAY
                  </span>
                  <span className="setting11-6">
                  WEDNESDAY
                  </span>
                  <span className="setting11-6">
                  THURSDAY
                  </span>
                  <span className="setting11-6">
                  FRIDAY
                  </span>
                  <span className="setting11-6">
                  SATURDAY
                  </span>
                  <span className="setting11-6">
                  SUNDAY
                  </span>
               </div>
               
               <div
              class="form-group"
              style={{
                position: "relative",
               display: "flex",
                flexDirection: "column",
                width: "80%",
                top: "9.2rem",}}>                 
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  (NON-WORKING DAY)
                  </span>
                  <span className="setting11-6">
                  (NON-WORKING DAY)
                  </span>
                </div>
                </div>
                </div>

                <div className="setting11-4" style={{marginLeft:"9rem", fontSize:"14px" }}>
                  <div style={{display:"flex", flexDirection:"row"}}>    
                        <div className="Employee6-12" style={{marginLeft:"30rem", fontSize:"16px",  marginBottom:"0.7rem", fontWeight:"800"}}>
                            <span> 
                            Mon-Fri, Duration 45 hours/week
                            </span>
                        </div>
                        <div style={{marginLeft:"25rem",marginTop:"2rem"}}>
                                <div className="dropdown">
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
                                                width: "7.3px",
                                            }}>
                                        </div>
                                        <div
                                        className="mysetting__dropdown"
                                        style={{
                                            background: "#003666",
                                            marginTop: "1%",
                                            marginTop: "1%",
                                            height: "7.3px",
                                            width: "7.3px",
                                        }}
                                        ></div>
                                        <div
                                        className="mysetting__dropdown"
                                        style={{
                                            background: "#003666",
                                            marginTop: "1%",
                                            height: "7.3px",
                                            width: "7.3px",
                                        }}
                                        ></div>
                                    </div>
                                    <div
                                        class="dropdown-menu"
                                        aria-labelledby="dropdownMenuButton">
                                        <Link
                                        to="/Setting12"
                                        class="dropdown-item"
                                        style={{ fontFamily: "Inter" }}
                                        >
                                        Duplicate
                                        </Link>
                                        <Link
                                        to="/Setting14"
                                        class="dropdown-item"
                                        style={{ fontFamily: "Inter" }}
                                        >
                                        Edit 
                                        </Link>
                                        <Link
                                        to="/Setting15"
                                        class="dropdown-item"
                                        style={{ fontFamily: "Inter" }}
                                        >
                                        Delete
                                        </Link>
                                    </div>
                            </div>
                        </div>
                        
                  </div> 
                  <div style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",}}>
                  <div
              class="form-group"
              style={{
                display: "flex",
                flexDirection: "column",
                width: "50%",}}>
             <span className="setting11-5">
              STANDARD WORKING HOURS/DAY
            </span>
            <span className="setting11-5">
            EFFECTIVE FROM
            </span>
            <span className="setting11-5">
              SCHEDULE TYPE
            </span>
            <span className="setting11-5">
              TOTAL WORKING HOURS/WEEK
            </span>
            <span className="setting11-5">
             DAILY WORKING HOURS
            </span>
            </div>
            <div
              class="form-group"
              style={{
               display: "flex",
                flexDirection: "column",
                width: "50%",}}>
                  <span className="setting11-6">
                 8H 00M
                  </span>
                  <span className="setting11-6">
                  01 Jan 2000
                  </span>
                  <span className="setting11-6">
                  DURATION-BASED
                  </span>
                  <span className="setting11-6">
                  40H 00M
                  </span>
                  <span className="setting11-6">
                  MONDAY
                  </span>
                  <span className="setting11-6">
                  TUESDAY
                  </span>
                  <span className="setting11-6">
                  WEDNESDAY
                  </span>
                  <span className="setting11-6">
                  THURSDAY
                  </span>
                  <span className="setting11-6">
                  FRIDAY
                  </span>
                  <span className="setting11-6">
                  SATURDAY
                  </span>
                  <span className="setting11-6">
                  SUNDAY
                  </span>
               </div>
               
               <div
              class="form-group"
              style={{
                position: "relative",
               display: "flex",
                flexDirection: "column",
                width: "80%",
                top: "9.2rem",}}>                 
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  (NON-WORKING DAY)
                  </span>
                  <span className="setting11-6">
                  (NON-WORKING DAY)
                  </span>
                </div>
                </div>
                </div>

                <div className="setting11-4" style={{marginLeft:"9rem", fontSize:"14px" }}>
                  <div style={{display:"flex", flexDirection:"row"}}>    
                        <div className="Employee6-12" style={{marginLeft:"32.3rem", fontSize:"16px", marginBottom:"0.7rem",fontWeight:"800" }}>
                            <span> 
                            New schedule
                            </span>
                        </div>
                        <div style={{marginLeft:"32.5rem",marginTop:"2rem"}}>
                                <div className="dropdown">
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
                                                width: "7.3px",
                                            }}>
                                        </div>
                                        <div
                                        className="mysetting__dropdown"
                                        style={{
                                            background: "#003666",
                                            marginTop: "1%",
                                            marginTop: "1%",
                                            height: "7.3px",
                                            width: "7.3px",
                                        }}
                                        ></div>
                                        <div
                                        className="mysetting__dropdown"
                                        style={{
                                            background: "#003666",
                                            marginTop: "1%",
                                            height: "7.3px",
                                            width: "7.3px",
                                        }}
                                        ></div>
                                    </div>
                                    <div
                                        class="dropdown-menu"
                                        aria-labelledby="dropdownMenuButton">
                                        <Link
                                        to="/Setting12"
                                        class="dropdown-item"
                                        style={{ fontFamily: "Inter" }}
                                        >
                                        Duplicate
                                        </Link>
                                    </div>
                            </div>
                        </div>
                        
                  </div> 
                  <div style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",}}>
                  <div
              class="form-group"
              style={{
                display: "flex",
                flexDirection: "column",
                width: "50%",}}>
             <span className="setting11-5">
              STANDARD WORKING HOURS/DAY
            </span>
            <span className="setting11-5">
            EFFECTIVE FROM
            </span>
            <span className="setting11-5">
              SCHEDULE TYPE
            </span>
            <span className="setting11-5">
              TOTAL WORKING HOURS/WEEK
            </span>
            <span className="setting11-5">
             DAILY WORKING HOURS
            </span>
            </div>
            <div
              class="form-group"
              style={{
               display: "flex",
                flexDirection: "column",
                width: "50%",}}>
                  <span className="setting11-6">
                 8H 00M
                  </span>
                  <span className="setting11-6">
                  01 Jan 2000
                  </span>
                  <span className="setting11-6">
                  DURATION-BASED
                  </span>
                  <span className="setting11-6">
                  40H 00M
                  </span>
                  <span className="setting11-6">
                  MONDAY
                  </span>
                  <span className="setting11-6">
                  TUESDAY
                  </span>
                  <span className="setting11-6">
                  WEDNESDAY
                  </span>
                  <span className="setting11-6">
                  THURSDAY
                  </span>
                  <span className="setting11-6">
                  FRIDAY
                  </span>
                  <span className="setting11-6">
                  SATURDAY
                  </span>
                  <span className="setting11-6">
                  SUNDAY
                  </span>
               </div>
               
               <div
              class="form-group"
              style={{
                position: "relative",
               display: "flex",
                flexDirection: "column",
                width: "80%",
                top: "9.2rem",}}>                 
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  8H 00M
                  </span>
                  <span className="setting11-6">
                  (NON-WORKING DAY)
                  </span>
                  <span className="setting11-6">
                  (NON-WORKING DAY)
                  </span>
                </div>
                </div>
                </div>
            </Container>
        </div>
    );
}
export default Setting;