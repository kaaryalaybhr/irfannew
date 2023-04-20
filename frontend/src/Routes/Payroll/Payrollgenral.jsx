import React, {useState} from "react";
import Header from "../../Header";
import "./Payroll.css";
import pay from "../../images/manage-employee2.png";
import pay1 from "../../images/202.png";
import {Container, Dropdown} from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import DropdownItem from "react-bootstrap/esm/DropdownItem";
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import { Link } from "react-router-dom";
function Payroll(){
    const [data, setdata]=useState("INR")
    const [data1, setdata1]=useState("IND")


    return(
        <div>
            <Header Payroll="true" />
            <Container>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"-6rem"}}>
                        <p className="gen1" style={{color:"#E0791B"}}>General</p>
                    </div>
                    <Link to="/Payroll/Paycycle" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1">Pay Cycles</p>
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
                <div className="gen2">
                    <p className="gen3">General</p>
                    <hr style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{display:"flex", flexDirection:'column'}}>
                            <div>
                                <p className="gen4">Currency <span style={{color:"red"}}>*</span></p>
                            </div>
                            <div>
                                <p className="gen4">Calculate Monthly Salary Based On  <span style={{color:"red"}}>*</span></p>
                            </div>
                            <div>
                                <p className="gen4">Location <span style={{color:"red"}}>*</span></p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column"}}>
                            <div style={{marginTop:"-2.7rem", marginLeft:"4rem"}}>
                                <Dropdown>
                                    <DropdownToggle className="Pay2" id="dropdown-basic" style={{width:"400px"}}>
                                        {data}
                                    </DropdownToggle>
                                    <DropdownMenu style={{ color: "black", marginLeft: "24rem"}}>
                                        <DropdownItem  onClick={() => setdata("Doller")} className="recruit__dropdown"href="#/action-1" style={{ color: "black" }}>
                                            Doller
                                        </DropdownItem>
                                        <DropdownItem  onClick={() => setdata("USD")} className="recruit__dropdown"href="#/action-1" style={{ color: "black" }}>
                                            USD
                                        </DropdownItem>
                                        <DropdownItem  onClick={() => setdata("Euro")} className="recruit__dropdown"href="#/action-1" style={{ color: "black" }}>
                                            Euro
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                            <div style={{marginTop:"1rem", marginLeft:"4rem"}}>
                                <input type="date" className="gen5" />
                            </div>
                            <div style={{marginTop:"-1.2rem", marginLeft:"4rem"}}>
                                <Dropdown>
                                    <DropdownToggle className="Pay2" id="dropdown-basic" style={{width:"400px"}}>
                                        {data1}
                                    </DropdownToggle>
                                    <DropdownMenu style={{ color: "black", marginLeft: "24rem"}}>
                                        <DropdownItem  onClick={() => setdata1("USA")} className="recruit__dropdown"href="#/action-1" style={{ color: "black" }}>
                                            USA
                                        </DropdownItem>
                                        <DropdownItem  onClick={() => setdata1("Singapore")} className="recruit__dropdown"href="#/action-1" style={{ color: "black" }}>
                                            Singapore
                                        </DropdownItem>
                                        <DropdownItem  onClick={() => setdata1("America")} className="recruit__dropdown"href="#/action-1" style={{ color: "black" }}>
                                            America
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                        </div>
                    </div>
                    <p className="gen6">To calculate prorate salaries for employees who join in the middle of your payroll cycle</p>
                </div>
            </Container>
        </div>
    );
}
export default Payroll;