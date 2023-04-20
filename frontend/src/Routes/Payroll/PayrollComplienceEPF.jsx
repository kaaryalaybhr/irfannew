import React, {useState} from "react";
import Header from "../../Header";
import "./Payroll.css";
import pay from "../../images/manage-employee2.png";
import pay1 from "../../images/202.png";
import {Container, Dropdown} from "react-bootstrap";
import { Link } from "react-router-dom";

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
                    <Link style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"250px", color:"#E0791B"}}>Compliance Components</p>
                        </div>
                    </Link>
                    <Link to="/Payroll/SalaryComponent" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px"}}>Salary Components</p>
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
                <div style={{display:"flex", flexDirection:"row", marginLeft:"6rem"}}>
                    <Link to="/Payroll/ComplienceComponent/ESI" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px", }}>ESI</p>
                        </div>
                    </Link>
                    <Link style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px",color:"#E0791B"}}>EPF</p>
                        </div>
                    </Link>
                    <Link to="#" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px"}}>PROFESSIONAL TAX</p>
                        </div>
                    </Link>
                    <Link style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"250px"}}>LABOUR WELFARE FUND</p>
                        </div>
                    </Link>
                </div>
                <div className="cyc" style={{marginTop:"1rem"}}>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginLeft:"17rem"}}>
                            <p className="gen3">BHR Pay</p>
                        </div>
                        <div className="dropdown" style={{marginLeft:"13rem", marginTop:"0.5rem"}}>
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
                                    <Link to="/Payroll/ComplienceComponent/EPF/EditEPF"class="dropdown-item"style={{ fontFamily: "Inter" }}>
                                    Edit EPF
                                    </Link>
                                </div>
                        </div>
                    </div>
                    <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{display:"flex", flexDirection:"column", marginLeft:"2rem"}}>
                            <div>
                                <p className="cyc2">Deduction Cycle</p>
                            </div>
                            <div>
                                <p className="cyc2">Employee's Contribution</p>
                            </div>
                            <div>
                                <p className="cyc2">Employer's Contribution</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column", marginLeft:"2rem"}}>
                            <div>
                                <p className="cyc2">Monthly </p>
                            </div>
                            <div>
                                <p className="cyc2">12% of Actual PF Wage</p>
                            </div>
                            <div>
                                <p className="cyc2">12% of Actual PF Wage</p>
                            </div>
                        </div>
                    </div>
                </div>
    </Container>
    </div>
    );
}
export default Payroll;