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
import circle1 from "./images/1202.png"
import check from './images/Mask_checklist.png'
import  searchbar  from './images/search_black_24dp 1.png';
import circle from './images/1202.png'

function Setting(){
    const [checked1,setcheckded1]  = useState(false);
    const click = () => {
        {
            checked1 ? setcheckded1(false) : setcheckded1(true);
        }
}
const [opac,setopac] = useState('10');
    const [data, setdata] = useState(true);

    const showsearch = () => {
        setopac('0.1')
    }
    const showicon = (e) => {
       
          
        if(data)
        { 
          setdata(false);
          
      }
        else
        { 
          setdata(true);
          setopac('10');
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
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Admin</p>
                </div>
                </Link>
                <Link to="/Setting30" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>Employee</p>
                </div>
                </Link>
                <Link to="#"  style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#E0791B"}}>Supervisor</p>
                </div>
                </Link>
                <Link to="/Setting33" style={{textDecoration:"none"}}>
                <div className="report-1" style={{marginLeft:"2rem", width:"120px"}}>
                    <p style={{marginTop:"0.4rem", color:"#003666"}}>HR Admin</p>
                </div>
                </Link>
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
                <Link to="/Setting37" style={{textDecoration:"none"}}>
                    <div className="report-1" style={{marginLeft:"30rem", width:"120px", marginTop:"1rem"}}>
                        <p style={{marginTop:"0.5rem", color:"#003666"}}>PERMISSIONS</p>
                    </div>
                </Link>
                <Link to="#" style={{textDecoration:"none"}}>
                    <div className="report-1" style={{marginLeft:"5rem", width:"120px", marginTop:"1rem"}}>
                        <p style={{marginTop:"0.5rem", color:"#e0791B"}}>MEMBERS</p>
                    </div>
                </Link>
            </div>
            <div className="setting29-1">
                <div onClick={showsearch}>
                    <img
                    src={searchbar}
                    className="setting29-3"
                    style={{ opacity: opac}}/>
                    <input type="text" placeholder="Search" className="setting29-2" onClick={showicon}/>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{fontFamily:"inter", fontWeight:"600", marginLeft:"1.3rem", marginTop:"1rem"}}>
                        <p>Muskan Bhatia</p>
                    </div>
                    <div style={{fontFamily:"inter", fontWeight:"600", marginLeft:"1.3rem", marginTop:"1rem"}}>
                        <p> hr@beyondhumanresource.com</p>
                    </div>
                </div>
            </div>
        </Container>
        </div>
    );
}
export default Setting;