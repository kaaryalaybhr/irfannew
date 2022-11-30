import React,{useState} from 'react';
import { Container, Row, Col } from "react-bootstrap";
import jobs from "./images/employee.png";
import './Employee7.css'
import candidate from "./images/directory.png";
import { Link } from "react-router-dom";
import setting from "./images/organization.png";
import searchbar from "./images/search_black_24dp 1.png";
import Header from "./Header";
import ell from "./images/Mask group--1.png"
import ed from "./images/000.png"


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
              <div onClick={showsearch} className="Employee7-1">
                <div className="Employee7-2" style={{ display: "flex" }}>
                  <img
                    src={searchbar}
                    className="Employee7-3"
                    style={{ opacity: opac }}
                  />
  
                  <input
                    type="search"
                    placeholder="Search"
                    style={{ width: "60%", paddingLeft: "3%" }}
                    className="Employee7-4"
                    onClick={showicon}
                  />
                  <div className="Employee7-5">
                    <Link to="/Employee1" style={{textDecoration:"none"}}>
                      <div>
                        <img src={jobs} className="Employee7-5-icon" />
                        <p
                          style={{
                            fontSize: "7px",
                            marginLeft: "4%",
                            textDecoration: "none",
                            color:"#E0791B",
                            fontFamily:"gorditas",
                            textAlign:"center",
                          }}
                        >
                          MANAGE <br /> EMPLOYEE
                        </p>
                      </div>
                    </Link>
                  </div>
                  <div className="Employee7-5" style={{ backgroundColor: "#ffffff" }}>
                    <Link to="/Employee12" style={{textDecoration:"none"}}>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <img src={candidate} className="Employee7-5-icon-1" />
                        <p
                          style={{
                            fontSize: "7px",
                            marginLeft: "4%",
                            color: "#003666",
                            fontFamily:"gorditas",
                            textAlign:"center",
                            textDecoration: "none",
                          }}
                        >
                          DIRECTORY
                        </p>
                      </div>
                    </Link>
                  </div>
                  <div className="Employee7-5" style={{ backgroundColor: "#ffffff" }}>
                    <Link to="/Employee13" style={{textDecoration:"none"}}>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <img src={setting} className="Employee7-5-icon-2" />
                        <p
                          style={{
                            fontSize: "7px",
                            color: "#003666",
                            marginLeft: "-17%",
                            width: "4rem",
                            fontFamily:"gorditas",
                            textAlign:"center",
                            textDecoration: "none",
                          }}
                        >
                          ORG CHART
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <div
            style={{ display: "flex", flexDirection: "row", width: "200%", left:"-10%" }}
            className="Employee7-6"
          >
            <div
              className="rec-drop"
              style={{ marginLeft: "1%", position: "relative", left: "0%" }}
            >
              <div
                className="Employee7-7"
                style={{ border: "none", outline: "none" }}
              ><Link to="/Employee5" className='Employee5-50'>
                <button style={{backgroundColor: " #FAFAFA", border: "none", color:"#003666"}} className="Employee7-8">
                  General 
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop" style={{ marginLeft: "-7%", position: "relative", left: "10%" }}>
              <div className="Employee7-7">
              <Link to="/Employee6" className='Employee5-50'>
                <button style={{ backgroundColor: " #FAFAFA", color: "#003666 ", border: "none",}}className="Employee7-8">
                  Job
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop" style={{ marginLeft: "1%", position: "relative", left: "12%" }}>
              <div className="Employee7-7">
              <Link to="#" className='Employee5-50'>
                <button style={{backgroundColor: " #FAFAFA", color: "#E0791B", border: "none",}} className="Employee7-8">
                 Payroll
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop" style={{ marginLeft: "1%", position: "relative", left: "15%" }}>
              <div className="Employee7-7">
              <Link to="/Employee8" className='Employee5-50'>
                <button style={{ backgroundColor: " #FAFAFA", color: "#003666", border: "none",}} className="Employee7-8">
                  Documents
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop" style={{ marginLeft: "1%", position: "relative", left: "17%" }}>
              <div className="Employee7-7">
              <Link to="/Employee9" className='Employee5-50'>
                <button style={{backgroundColor: " #FAFAFA", color: "#003666",  border: "none",}} className="Employee7-8">
                 Dependents
                </button>
                </Link>
              </div>
            </div>
            <div className="rec-drop"style={{ marginLeft: "1%", position: "relative", left: "20%" }}>
              <div className="Employee7-7">
              <Link to="/Employee11" className='Employee5-50'>
                <button style={{ backgroundColor: " #FAFAFA",color: "#003666", border: "none", }} className="Employee7-8" >
                  Accounts settings
                </button>
                </Link>
              </div>
              </div>
              </div>
              <div className="Employee7-10" style={{height: "25rem"}}>
                  <div>    
                        <div className="Employee7-12"style={{marginLeft:"32rem"}}>
                            <p> 
                            RECURRING PAYMENTS
                            </p>
                            <button className="Employee7-13"> <img src={ell} />Recurring Payments</button>
                        </div>
                  </div>  
              </div>
              <div className="Employee7-10" style={{height: "20rem"}}>
              <div>    
                            <div className="Employee7-12" style={{marginLeft:"33rem"}}>
                            <p> 
                            SALARY INFORMATION
                            </p>
                            <button className="Employee7-13" style={{width: "20%", left: "36rem"}}> <img src={ell} />Salary Updates</button>
                            </div>
                            <div style={{
                              display:"flex",
                              flexDirection:"row",
                              width:"100%"
                            }}>
                              <span className="Employee7-14">
                              Effective Start
                              </span >
                              <span className="Employee7-14">         
                              Effective End
                              </span>
                              <span className="Employee7-14">
                              Fixed Salary
                              </span>
                              <span className="Employee7-14">
                              Reason
                              </span>
                            </div>
                            <div style={{
                              display:"flex",
                              flexDirection:"row",
                              width:"100%"
                            }}>
                               <span className="Employee7-15" style={{marginLeft:"8.5rem"}}>
                               03 APR 2022
                              </span>
                              <span className="Employee7-15" style={{marginLeft:"2.3rem"}}>
                              NO END DATE
                              </span>
                              <span className="Employee7-15" style={{marginLeft:"3rem"}}>
                              ₹ 50,000.00
                              </span>
                            </div>
                            </div> 
                            </div>

                            <div className="Employee7-10">
                            <div>
                            <div className="Employee7-12" style={{marginLeft:"36rem"}}>
                            <p> 
                            PAYROLL DETAILS
                            </p>
                            </div>
                            <div style={{
                              display:"flex",
                              flexDirection:"row",
                              width:"100%",
                              overflow:"auto"
                            }}>
                              
                              <span className="Employee7-16">
                              Period
                              </span >
                              <span className="Employee7-16">
                              Total Comp.
                              </span>
                              <span className="Employee7-16">
                              Actual
                              </span>
                              <span className="Employee7-16">
                              Recurring
                              </span>
                              <span className="Employee7-16">
                              One-off
                              </span>
                              <span className="Employee7-16">
                              Offset
                              </span>
                              <span className="Employee7-16">
                              OT
                              </span>
                              <span className="Employee7-16">
                              Unpaid
                              </span>
                              <span className="Employee7-16">
                              Off Cycle
                              </span>
                              <span className="Employee7-16">
                              Payslip
                              </span>
                              
                              
                            </div>
                            <div style={{
                              display:"flex",
                              flexDirection:"row",
                              width:"100%"
                            }}>
                               <span className="Employee7-17" style={{width:"15rem"}}>
                               01 Apr 2022 - 30 Apr 2022

                              </span>
                              <span className="Employee7-17" style={{marginLeft:"-2rem"}}>
                              ₹ 35,483.87
                              </span>
                              <span className="Employee7-17">
                              ₹ 35,483.87
                              </span>
                              <span className="Employee7-17" style={{marginLeft:"4rem"}}>
                              ₹ 0.00
                              </span>
                              <span className="Employee7-17">
                              ₹ 0.00
                              </span>
                              <span className="Employee7-17">
                              ₹ 0.00
                              </span>
                              <span className="Employee7-17" style={{marginLeft:"4rem"}}>
                              ₹ 0.00
                              </span>
                              <span className="Employee7-17">
                              ₹ 0.00
                              </span>
                              
                            </div>
                            <hr />
                            <div style={{
                              display:"flex",
                              flexDirection:"row",
                              width:"100%"
                            }}>
                               <span className="Employee7-17" style={{width:"15rem"}}>
                               01 Apr 2022 - 30 Apr 2022

                              </span>
                              <span className="Employee7-17" style={{marginLeft:"-2rem"}}>
                              ₹ 35,483.87
                              </span>
                              <span className="Employee7-17">
                              ₹ 35,483.87
                              </span>
                              <span className="Employee7-17" style={{marginLeft:"4rem"}}>
                              ₹ 0.00
                              </span>
                              <span className="Employee7-17">
                              ₹ 0.00
                              </span>
                              <span className="Employee7-17">
                              ₹ 0.00
                              </span>
                              <span className="Employee7-17" style={{marginLeft:"4rem"}}>
                              ₹ 0.00
                              </span>
                              <span className="Employee7-17">
                              ₹ 0.00
                              </span>
                            </div>
                            </div>
                            </div>
                            
              </Container>
             </div>
              
    )
}