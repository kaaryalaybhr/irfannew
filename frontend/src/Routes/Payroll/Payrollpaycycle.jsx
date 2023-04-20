import React, {useState} from "react";
import Header from "../../Header";
import "./Payroll.css";
import pay from "../../images/manage-employee2.png";
import pay1 from "../../images/202.png";
import {Container, Dropdown} from "react-bootstrap";
import { Link } from "react-router-dom";
function Payroll(){
    const [data, setdata]=useState("INR")
    const [data1, setdata1]=useState("IND")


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
                    <Link style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1"style={{color:"#E0791B"}}>Pay Cycles</p>
                        </div>
                    </Link>
                    <Link to="/Payroll/ComplienceComponent/ESI" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"250px"}}>Compliance Components</p>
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
                <div className="cyc">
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
                                    <Link to="/Payroll/Editpayroll"class="dropdown-item"style={{ fontFamily: "Inter" }}>
                                    Edit Pay Cycle
                                    </Link>
                                    <Link to="/Payroll/Newpayroll"class="dropdown-item"style={{ fontFamily: "Inter" }}>
                                    New Pay Cycle 
                                    </Link>
                                </div>
                        </div>
                    </div>
                    <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{display:"flex", flexDirection:"column",  marginLeft:"2rem"}}>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>Start From</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>Cut-Off Date</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}> Review Before Cut-off Date</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>  Use Time Attendance</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}> Frequency</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>  Person In Charge</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>  Criteria</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>  Use OT From Time Attendance</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column" , marginLeft:"2rem"}}>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>01 Mar 2022</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}> On Day 28</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}> 5 days</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}> Yes</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>Every 1 Month(s)</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}> MUSKAN BHATIA</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}> All Employees</p>
                            </div>
                            <div>
                                <p className="cyc2" style={{fontWeight:"800"}}>Yes</p>
                            </div>
                        </div>
                    </div>
                </div>

    </Container>
    </div>
    );
}
export default Payroll;