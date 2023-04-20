import React from "react";
import './Setting.css';
import { Link } from "react-router-dom";
import Header from "./Header";
import { Dropdown, Container } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import { useState } from 'react';
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import right from './images/accept.png';
import DropdownItem from "react-bootstrap/esm/DropdownItem";
import ellipse49 from './images/Ellipse 49.png';
import ellipse50 from './images/Ellipse 50.png'
import {Row,Col} from 'react-bootstrap'
import lock from "./images/lock.png";
import b from "./images/Mask group--1.png";
import edi from "./images/fc.png"
import Box from "./Assets/Box.jsx";

function Setting(){
    const [checked1,setcheckded1]  = useState(false);
    const click = () => {
        {
            checked1 ? setcheckded1(false) : setcheckded1(true);
        }
}
    const [data1, setdata1]= useState ("View and Edit")
    const [image2, setimage2] = useState(ellipse50);
    const changes1 = (e) => {
        console.log(e);
        if(e=='1'){
            setimage2(ellipse49) 
            setimage21(ellipse50);
            setimage22(ellipse50);
            setimage23(ellipse50);

          }
           if (e == "2") {
             setimage2(ellipse50);
             setimage21(ellipse49);
             setimage22(ellipse50);
             setimage23(ellipse50);

           }
            if (e == "3") {
              setimage2(ellipse50);
              setimage21(ellipse50);
              setimage22(ellipse49);
              setimage23(ellipse50);

            }
            if (e == "4") {
                setimage2(ellipse50);
                setimage21(ellipse50);
                setimage22(ellipse50);
                setimage23(ellipse49);
  
              }
        };
        const [boots1, setboots1] = useState(false);
        const [image21, setimage21] = useState(ellipse50);
      
        const changes11 = () => {      
        };
        const [boots12, setboots12] = useState(false);
        const [image22, setimage22] = useState(ellipse50);
        
        const [image23, setimage23] = useState(ellipse50);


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
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Permisions</p>
                </div>
                </Link>
                <Link to="/Setting24" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"150px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Employee Groups</p>
                </div>
                </Link>
            </div>
        </Container>
        <Container>
            <div style={{display:"flex", flexDirection:"row",}}>
                <Link to="#" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"17rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Admin</p>
                </div>
                </Link>
                <Link to="/Setting30" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Employee</p>
                </div>
                </Link>
                <Link to="/Setting32" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Supervisor</p>
                </div>
                </Link>
                <div className="report-1" style={{marginLeft:"2rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>HR Admin</p>
                </div>
                <div style={{marginLeft:"2rem", marginTop:"2.7rem"}}>
                    <Link to="#">
                        <button className="setting2-1" style={{width:"200px",}}> <img src={b} style={{marginRight:"0.5rem"}}/>NEW ROLE</button>
                    </Link>
                </div>
            </div>
            <div style={{justifyContent:"center",textAlign:"center", fontFamily:"inter", color:"#E0791B", marginTop:"0.5rem"}}>
                <p>Admin can see all fields, edit all fields, and do everything the system offers.</p>
            </div>
            <div style={{display:"flex", flexDirection:"row",}}>
                <Link to="#" style={{textDecoration:"none"}}>
                    <div className="report-1" style={{marginLeft:"30rem", width:"120px", marginTop:"1rem"}}>
                        <p style={{marginTop:"0.5rem", color:"#E0791B"}}>PERMISSIONS</p>
                    </div>
                </Link>
                <Link to="/Setting29" style={{textDecoration:"none"}}>
                    <div className="report-1" style={{marginLeft:"5rem", width:"120px", marginTop:"1rem"}}>
                        <p style={{marginTop:"0.5rem", color:"#003666"}}>MEMBERS</p>
                    </div>
                </Link>
            </div>
            <div className="setting28-1">
                <div style={{jsutifyContent:"center", textAlign:"center", fontFamily:"gorditas", color:"#E0791B", marginTop:"0.5rem"}}>
                    <p>Employee data</p>
                </div>
                <div className="setting28-2">
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <img src={lock} alt="" style={{marginTop:"1rem", marginLeft:"1rem"}} />
                        </div>
                        <div style={{color:"white", fontFamily:"gorditas", marginLeft:"2.1rem", marginTop:"0.5rem", fontSize:"18px"}}>
                            <p>Users with this role can access the information of</p>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div style={{marginLeft:"2rem"}}>
                                    <img
                                    src={image2}
                                    name="1" style={{marginLeft:"0.2rem", marginTop:"-2rem"}}
                                    onClick={(e) => changes1(e.target.name)} />
                                    <span style={{fontFamily:"inter",top:"-1.2rem", position:"relative", fontSize:"10px"}}>All employees including resigned ones</span>
                                </div>
                                <div style={{marginLeft:"3rem"}}>
                                    <img
                                    src={image21}
                                    name="2" style={{marginLeft:"0.2rem", marginTop:"-2rem"}}
                                    onClick={(e) => changes1(e.target.name)} />
                                    <span style={{fontFamily:"inter",top:"-1.2rem", position:"relative", fontSize:"10px"}}>Direct & indirect reports</span>
                                </div>
                            </div>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div style={{marginLeft:"2rem"}}>
                                    <img
                                    src={image22}
                                    name="3" style={{marginLeft:"0.2rem", marginTop:"-2rem"}}
                                    onClick={(e) => changes1(e.target.name)} />
                                    <span style={{fontFamily:"inter",top:"-1.2rem", position:"relative", fontSize:"10px"}}>All employees</span>
                                </div>
                                <div style={{marginLeft:"10.3rem"}}>
                                    <img
                                    src={image23}
                                    name="4" style={{marginLeft:"0.2rem", marginTop:"-2rem"}}
                                    onClick={(e) => changes1(e.target.name)} />
                                    <span style={{fontFamily:"inter",top:"-1.2rem", position:"relative", fontSize:"10px"}}>Direct reports</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="setting28-3">
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div className="report-1" style={{marginLeft:"5rem", width:"120px", marginTop:"1rem"}}>
                            <p style={{marginTop:"0.5rem", color:"#003666"}}>Section</p>
                        </div>
                        <div className="report-1" style={{marginLeft:"13rem", width:"120px", marginTop:"1rem"}}>
                            <p style={{marginTop:"0.5rem", color:"#003666"}}>Permision</p>
                        </div>
                    </div>
                    <hr />
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Personal Info</p>
                        </div>
                        <div style={{marginLeft:"14.5rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Address</p>
                        </div>
                        <div style={{marginLeft:"16.8rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Emergency Contact</p>
                        </div>
                        <div style={{marginLeft:"11.5rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/> 
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Offboarding Details</p>
                        </div>
                        <div style={{marginLeft:"11.7rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Bank Info</p>
                        </div>
                        <div style={{marginLeft:"16.6rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/> 
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Job Information</p>
                        </div>
                        <div style={{marginLeft:"13.5rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/> 
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Job History</p>
                        </div>
                        <div style={{marginLeft:"15.5rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>   
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Contract</p>
                        </div>
                        <div style={{marginLeft:"16.8rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Documents</p>
                        </div>
                        <div style={{marginLeft:"15.7rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Payslips</p>
                        </div>
                        <div style={{marginLeft:"17.3rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Payrolls</p>
                        </div>
                        <div style={{marginLeft:"17.5rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Dependents</p>
                        </div>
                        <div style={{marginLeft:"15.3rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                    <div style={{display:"flex",flexDirection:"row"}}>
                        <div style={{marginLeft:"5rem", fontFamily:"inter", color:"#003666"}}>
                            <p>Account Settings</p>
                        </div>
                        <div style={{marginLeft:"13rem", marginTop:"-0.7rem"}}>
                            <Dropdown>
                                <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                    <img src={edi} style={{width:"10px"}}/>
                                    {data1}
                                </DropdownToggle>
                                <DropdownMenu style={{marginLeft:"6rem"}}>
                                    <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                    </DropdownItem>
                                        <DropdownItem>
                                            <div
                                                style={{ display: "flex" }}
                                                onClick={() => setdata1("Male")}>
                                                <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                                Male
                                                </h6>
                                            </div>
                                        </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </div>
                    </div>
                    <hr  style={{marginTop:"-0.3rem"}}/>
                </div>
                <div style={{jsutifyContent:"center", textAlign:"center", fontFamily:"gorditas", color:"#E0791B", marginTop:"0.5rem"}}>
                    <p style={{fontSize:"20px"}}>Features</p>
                </div>
                <div style={{width:"90%"}}>
                    <Box />
                </div>
                

            </div>

        </Container>
        </div>
    );
}
export default Setting;