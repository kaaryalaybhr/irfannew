import React, {useState} from "react";
import Header from "../../Header";
import "./Payroll.css";
import pay from "../../images/manage-employee2.png";
import pay1 from "../../images/202.png";
import {Container, Dropdown} from "react-bootstrap";
import { Link } from "react-router-dom";
import v from "../../images/Mask group--1.png";

function Payroll(){
    return(
        <div>
            <Header Payroll="true" />
            <Container>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <Link to="/Payroll/General"style={{textDecoration:"none"}}>
                        <div style={{marginLeft:"-6rem"}}>
                            <p className="gen1">General</p>
                        </div>
                    </Link>
                    <Link to ="/Payroll/Paycycle" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1">Pay Cycles</p>
                        </div>
                    </Link>
                    <Link to="/Payroll/ComplienceComponent/ESI" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"250px", color:"#003666"}}>Compliance Components</p>
                        </div>
                    </Link>
                    <Link style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px", color:"#E0791B"}}>Salary Components</p>
                        </div>
                    </Link>
                    <Link to="/Payroll/SalaryPolicy" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px"}}>Salary Polices</p>
                        </div>
                    </Link>
                    <Link style={{textDecoration:"none"}}>
                        <div>
                        <img src={pay}  className="bog-icon-2" style={{marginTop:"1rem", marginLeft:"1rem"}} />
                        </div>
                    </Link>
                    <Link style={{textDecoration:"none"}}>
                        <div>
                        <img src={pay1} className="bog-icon-2" style={{marginTop:"1rem", marginLeft:"0.5rem"}}/>
                        </div>
                    </Link>
                </div>
                <div style={{display:"flex", flexDirection:"row", marginLeft:"14rem"}}>
                    <Link to="#" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px",  color:"#E0791B"}}>EARNINGS</p>
                        </div>
                    </Link>
                    <Link to="/Payroll/ComplienceComponent/ProfessionalTax/Allowances" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px",}}>ALLOWANCES</p>
                        </div>
                    </Link>
                    <Link to="/Payroll/ComplienceComponent/ProfessionalTax/Deduction" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px",}}>DEDUCTIONS</p>
                        </div>
                    </Link>
                </div>
                <div style={{textAlign:"right"}}>
                    <Link to="/Payroll/ComplienceComponent/ProfessionalTax/NewEarning">
                        <button className="tax"><img src={v} style={{marginRight:"1rem"}}/>New Earning Component</button>
                    </Link>
                </div>
                <div className="tax1">
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p className="gen1" style={{width:"120px",}}>Name</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"130px",}}>Description</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"130px",}}>Pro-Data</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"130px",}}>Taxable</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"260px",}}>Contribute to Insurance & Fund</p>
                        </div>
                        <div className="dropdown" style={{marginLeft:"4rem", marginTop:"2rem"}}>
                            <div className="mysetting__button shadow-none" style={{ border: "none", boxShadow: "none" }}
                                type="button" id="dropdownMenuButton" data-toggle="dropdown"aria-haspopup="true"aria-expanded="false">
                                <div className="mysetting__dropdown"
                                style={{background: "#003666",marginTop: "1%", marginTop: "1%", height: "7.3px", width: "7.3px"}}>
                                </div>
                                <div className="mysetting__dropdown"
                                style={{ background: "#003666",marginTop: "1%",marginTop: "1%",height: "7.3px",width: "7.3px",}}>
                                </div>
                                <div
                                className="mysetting__dropdown"
                                style={{background: "#003666", marginTop: "1%",height: "7.3px",width: "7.3px",}}>
                                </div>
                            </div>
                            <div
                                class="dropdown-menu"aria-labelledby="dropdownMenuButton">
                                <Link to="#"class="dropdown-item"style={{ fontFamily: "Inter" }}>
                                Edit EPF
                                </Link>
                            </div>
                        </div>
                    </div>
                    <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p className="cyc2" style={{marginLeft:"2.7rem"}}>Basic Salary</p>
                        </div>
                        <div>
                            <p className="cyc2" style={{marginLeft:"6.5rem"}}>-</p>
                        </div>
                        <div>
                            <p className="cyc2" style={{marginLeft:"9.3rem"}}>Yes</p>
                        </div>
                        <div>
                            <p className="cyc2" style={{marginLeft:"8.6rem"}}>Yes</p>
                        </div>
                        <div>
                            <p className="cyc2" style={{marginLeft:"10rem"}}>Yes • ESI, EPF</p>
                        </div>
                    </div>
                    <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                </div>
        </Container>
        </div>
    );
}
export default Payroll;