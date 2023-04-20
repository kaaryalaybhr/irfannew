import React,{useState} from 'react';
import { Container, Row, Col } from "react-bootstrap";
import jobs from "../../images/manage-employee2.png";
import './Employee8.css'
import candidate from "../../images/dircetory.png";
import { Link } from "react-router-dom";
import setting from "../../images/org-chart2.png";
import searchbar from "../../images/search_black_24dp 1.png";
import Header from "../../Header";
import ell from "../../images/Group.png"
import ed from "../../images/del.png"
import eda from "../../images/download 5.png"


export default function Userdata() {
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
    return (
        <div style={{overflow:'hidden', width:"100%"}}>
        <Header Employee="true"/>
        <Container>
              <div onClick={showsearch} className="Employee8-1">
                <div className="Employee8-2" style={{ display: "flex" }}>
                  <img
                    src={searchbar}
                    className="Employee8-3"
                    style={{ opacity: opac }}
                  />
  
                  <input
                    type="search"
                    placeholder="Search"
                    style={{ width: "60%", paddingLeft: "3%" }}
                    className="Employee8-4"
                    onClick={showicon}
                  />
                  <div className="bog" style={{marginLeft:"2rem"}}>
              <Link to="/Employee1">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={jobs}  className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Employee12"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-2rem"}}>
                  <img src={candidate} className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"-0.5rem"}}/>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Employee13"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={setting} className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"-1.5rem"}} />
                </div>
              </Link>
            </div>
                </div>
              </div>
              <div
            style={{ display: "flex", flexDirection: "row", width: "200%", left:"-10%" }}
            className="Employee8-6"
          >
            <div
              className="rec-drop"
              style={{ marginLeft: "1%", position: "relative", left: "0%" }}
            >
              <div
                className="Employee8-7"
                style={{ border: "none", outline: "none" }}
              ><Link to="/Employee5" className='Employee5-50'>
                <button style={{backgroundColor: " #FAFAFA", border: "none", color:"#003666"}} className="Employee8-8">
                  General 
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop" style={{ marginLeft: "-7%", position: "relative", left: "10%" }}>
              <div className="Employee8-7">
              <Link to="/Employee6" className='Employee5-50'>
                <button style={{ backgroundColor: " #FAFAFA", color: "#003666 ", border: "none",}}className="Employee8-8">
                  Job
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop" style={{ marginLeft: "1%", position: "relative", left: "12%" }}>
              <div className="Employee8-7">
              <Link to="/Employee7" className='Employee5-50'>
                <button style={{backgroundColor: " #FAFAFA", color: "#003666", border: "none",}} className="Employee8-8">
                 Payroll
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop" style={{ marginLeft: "1%", position: "relative", left: "15%" }}>
              <div className="Employee8-7">
              <Link to="#" className='Employee5-50'>
                <button style={{ backgroundColor: " #FAFAFA", color: "#E0791B", border: "none",}} className="Employee8-8">
                  Documents
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop" style={{ marginLeft: "1%", position: "relative", left: "17%" }}>
              <div className="Employee8-7">
              <Link to="/Employee9" className='Employee5-50'>
                <button style={{backgroundColor: " #FAFAFA", color: "#003666",  border: "none",}} className="Employee8-8">
                 Dependents
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop"style={{ marginLeft: "1%", position: "relative", left: "20%" }}>
              <div className="Employee8-7">
              <Link to="/Employee11" className='Employee5-50'>
                <button style={{ backgroundColor: " #FAFAFA",color: "#003666", border: "none", }} className="Employee8-8" >
                  Accounts settings
                </button>
                </Link>
              </div>
              </div>
              </div>
              <div className="Employee8-10" style={{height: "25rem"}}>
                  <div>    
                        <div className="Employee8-12">
                            <p> 
                            CONTRACTS
                            </p>
                            <button className="Employee8-13"> <img src={ell} style={{paddingRight:"0.2rem", width:"18px"}} /> <span>Upload </span></button>
                        </div>
                        <span className="Employee8-14">
                          FILE NAME
                        </span>
                  </div>  
                        <p className="Employee8-15">
                        Isaac Rejoice Contract-pages-deleted-converted.docx
                        <img src={eda} className="Employee8-16"/><img src={ed} style={{marginLeft:"0.5rem"}}/>
                        </p>
                        <hr />
                        <p className="Employee8-15">
                        WhatsApp Image 2022-03-30 at 11.58.07 AM.jpeg
                        <img src={eda} className="Employee8-17" /><img src={ed}style={{marginLeft:"0.5rem"}} />
                        </p>                
               </div>
               <div className="Employee8-10" style={{height: "22rem"}}>
               <div>    
                        <div className="Employee8-12">
                            <p> 
                            PERSONAL DOCUMENTS
                            </p>
                            <button className="Employee8-13"> <img src={ell} style={{paddingRight:"0.2rem", width:"18px"}}/><span> Upload </span></button>
                        </div>
                        <span className="Employee8-14">
                          FILE NAME
                        </span>
                  </div>  
                        <p className="Employee8-15">
                        Isaac Rejoice Contract-pages-deleted-converted.docx
                        <img src={eda} className="Employee8-16"/><img src={ed}style={{marginLeft:"0.5rem"}} />
                        </p>
                        <hr />
                        <p className="Employee8-15">
                        WhatsApp Image 2022-03-30 at 11.58.07 AM.jpeg
                        <img src={eda} className="Employee8-17" /><img src={ed} style={{marginLeft:"0.5rem"}} />
                        </p>                
              
               </div>
               <div className="Employee8-10" style={{height: "22rem"}}>
                  <div className="Employee8-12">
                            <p> 
                            PAYSLIPS  
                            </p>
                  </div>
                  <div style={{
                              display:"flex",
                              flexDirection:"row",
                              width:"100%"
                            }}>
                              <span className="Employee8-18">
                              File Name
                              </span >
                              <span className="Employee8-18">
                              Month
                              </span>
                              <span className="Employee8-18">
                              Uploaded By
                              </span>
                              <span className="Employee8-18">
                              Uploaded date
                              </span>
                            </div>
                            <div style={{
                              display:"flex",
                              flexDirection:"row",
                              width:"100%"
                            }}>
                               <span className="Employee8-19" style={{marginLeft:"5rem"}}>
                               RESUME vishal.docx
                              </span>
                              <span className="Employee8-19" style={{marginLeft:"0.7rem"}}>
                              
                              </span>
                              <span className="Employee8-19" style={{marginLeft:"-0.5rem"}}>
                              MUSKAN BHATIA
                              </span>
                              <span className="Employee8-19" style={{marginLeft:"0rem"}}>
                              03 Apr 2022   
                                                       
                              </span>
                              

                            </div>
               </div>













              </Container>
             </div>
              
    )
}