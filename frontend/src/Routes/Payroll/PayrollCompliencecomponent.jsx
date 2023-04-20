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
                    <Link to="/Payroll/SalaryPolicy"style={{textDecoration:"none"}}>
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
                    <Link style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px", color:"#E0791B"}}>ESI</p>
                        </div>
                    </Link>
                    <Link to= "/Payroll/ComplienceComponent/EPF" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px"}}>EPF</p>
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
                    <p className="gen3">ESI</p>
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
                                <p className="cyc2">0.75 % of Gross Pay</p>
                            </div>
                            <div>
                                <p className="cyc2">3.25 % of Gross Pay</p>
                            </div>
                        </div>
                    </div>
                    <div className="comp">
                        <p style={{marginLeft:"1rem",marginTop:"0.5rem", fontFamily:"inter", color:"#E0791B"}}>Note</p>
                        <p style={{marginLeft:"1rem", fontFamily:"inter", color:"#003666"}}>ESI deductions will be made only if the employee’s monthly salary is less than or equal to ₹ 21,000.
                         If the employee gets a salary revision which increases their monthly salary above ₹ 21,000, 
                         they would have to continue making ESI contributions till the end of the contribution period in which the salary was revised
                          (April-September or October-March).</p>
                    </div>
                </div>
        </Container>
        </div>
    );
}
export default Payroll;