import React, {useState} from "react";
import Header from "../../Header";
import "./Payroll.css";
import pay from "../../images/manage-employee2.png";
import pay1 from "../../images/202.png";
import {Container, Dropdown} from "react-bootstrap";
import { Link } from "react-router-dom";
import searchbar from "../../images/search_black_24dp 1.png";
import img from "../../images/Mask group--1.png"

function Payroll(){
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
                    <Link to="/Payroll/SalaryComponent" style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px"}}>Salary Components</p>
                        </div>
                    </Link>
                    <Link style={{textDecoration:"none"}}>
                        <div>
                            <p className="gen1" style={{width:"220px", color:"#E0791b"}}>Salary Polices</p>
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
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div onClick={showsearch} style={{marginTop:"1rem"}}>
                        <img src={searchbar} alt="searchbar" style={{opacity : opac}} className="Search001" />
                        <input type="Search" placeholder="Search" onClick={showicon} className="SearchBox001" />
                    </div>
                    <div style={{marginTop:"1rem"}}>
                        <button className="NewPolicy"> <img src={img} alt="img" /> NEW POLICY</button>
                    </div>
                </div>         
                <div className="tax1">
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p className="gen1" style={{width:"150px",marginLeft:"7rem"}}>Name</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"180px",marginLeft:"5rem"}}>Description</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"180px",marginLeft:"5rem"}}>Eligibility</p>
                        </div>
                        
                        
                        <div className="dropdown" style={{marginLeft:"9rem", marginTop:"2.2rem"}}>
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
                                <Link to="#"class="dropdown-item"style={{ fontFamily: "Inter" }}>
                                Edit EPFAS
                                </Link>
                            </div>
                            
                        </div>
                    </div>
                    <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p className="cyc2" style={{marginLeft:"11rem"}}>Try</p>
                        </div>
                        <div>
                            <p className="cyc2" style={{marginLeft:"14rem"}}>-</p>
                        </div>
                        <div>
                            <p className="cyc2" style={{marginLeft:"13rem"}}>All Employees</p>
                        </div>
                        
                    </div>
                    <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                </div>
        </Container>
        </div>
    );
}
export default Payroll;