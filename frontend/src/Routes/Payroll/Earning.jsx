import React, {useState} from "react";
import "./Payroll.css";
import { Link } from "react-router-dom";
import img from "../../images/Mask group--1.png"
import Radio from "../../Assets/Radio";

function payroll(){
    return(
        <div className="editpay" style={{height:"150vh"}}>
            <div className="editpay1">
                <p className="gen3">Create Policy</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"3rem"}}>
                        <p className="gen4">Name <span style={{color:"red"}}>*</span></p>
                    </div>
                    <div style={{marginLeft:"8rem"}}>
                        <input type="text" placeholder="Name" className="editpay3" />
                    </div>
                </div>
                <div style={{marginLeft:"3rem"}}>
                    <p className="gen4">Discription</p>
                </div>
                <div style={{marginTop:"-1rem"}}>
                    <textarea className="text"></textarea>
                </div>
                <hr style={{width:"96%", marginLeft:"0.7rem", marginTop:"0.5rem"}}/>
                <div style={{marginLeft:"3rem"}}>
                    <p className="gen4" style={{fontFamily:"gorditas", color:"#E0791B" }}>Earnings</p>
                </div>
                <div style={{marginTop:"-0.5rem"}}>
                    <Link to="/Payroll/Selectearning">
                        <button className="NewPolicy1"> <img src={img} alt="img" /> Select Component </button>
                    </Link>
                </div>
                <hr style={{width:"96%", marginLeft:"0.7rem", marginTop:"0.8rem"}}/>
                <div style={{marginLeft:"3rem"}}>
                    <p className="gen4" style={{fontFamily:"gorditas", color:"#E0791B" }}>Allowances</p>
                </div>
                <div style={{marginTop:"-0.5rem"}}>
                    <Link to="/Payroll/Selectallownace">  
                        <button className="NewPolicy1"> <img src={img} alt="img" /> Select Component </button>
                    </Link>
                </div>
                <hr style={{width:"96%", marginLeft:"0.7rem", marginTop:"0.8rem"}}/>
                <div style={{marginLeft:"3rem"}}>
                    <p className="gen4" style={{fontFamily:"gorditas", color:"#E0791B" }}>Deductions</p>
                </div>
                <div style={{marginTop:"-0.5rem"}}>
                    <Link to="/Payroll/Selectdeduction">
                        <button className="NewPolicy1"> <img src={img} alt="img" /> Select Component </button>
                    </Link>
                </div>
                <hr style={{width:"96%", marginLeft:"0.7rem", marginTop:"0.8rem"}}/>
                <div style={{marginLeft:"3rem"}}>
                    <p className="gen4" style={{fontFamily:"gorditas", color:"#E0791B" }}>Compliances</p>
                    <p className="gen4" style={{fontFamily:"inter", color:"#003666",marginTop:"-1rem" }}>Compliances included ESI, EPF</p>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"-1rem", marginLeft:"8%"}}>
                        <Radio />
                    </div>
                    <div>
                        <p className="gen4" style={{fontFamily:"inter", color:"#003666",marginTop:"-1rem" }}>Professional Tax</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"-1rem", marginLeft:"8%"}}>
                        <Radio  name="2"/>
                    </div>
                    <div>
                        <p className="gen4" style={{fontFamily:"inter", color:"#003666",marginTop:"-1rem" }}>Labour Welfare Fund</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div>
                        <button className="NewPolicy1" style={{background:"#003666", color:"white", width:"130px"}}> Create </button>
                    </div>
                    <div>
                        <button className="NewPolicy1" style={{background:"#003666", color:"white", width:"130px", marginLeft:"5rem"}}> Cancel </button>
                    </div>
                    <div>
                        <button className="NewPolicy1" style={{background:"#003666", color:"white", width:"230px",marginLeft:"5rem"}}> Save and Assign Employee </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default payroll;
