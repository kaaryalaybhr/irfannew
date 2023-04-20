import React, {useState} from "react";
import "./Payroll.css";
import { Link } from "react-router-dom";
import Radio from "../../Assets/Radio.jsx";

function Payroll(){
   
    return(
        <div className="editpay">
            <div className="editpay1">
                <p className="gen3">Create Allowance Component</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div style={{display:"flex", flexDirection:"row", marginLeft:"3rem"}}>
                    <div>
                        <p className="gen4">Type <span style={{color:"red"}}>*</span></p>
                    </div>
                    <div style={{marginLeft:"6rem"}}>
                        <input type="text" placeholder="Earning" className="editpay3" style={{width:"480px"}} />
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row", marginLeft:"3rem"}}>
                    <div>
                        <p className="gen4">Name <span style={{color:"red"}}>*</span></p>
                    </div>
                    <div style={{marginLeft:"6rem"}}>
                        <input type="text" placeholder="Name" className="editpay3" style={{width:"480px"}} />
                    </div>
                </div>
                <p className="cyc2" style={{marginLeft:"4rem"}}>Description</p>
                <textarea className="Earning"></textarea>
                <p className="gen3">Other Configurations</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div className="EPF" style={{width:"82%", marginLeft:"4rem"}}>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{paddingTop:"0.5rem"}}>
                            <p className="gen4" style={{paddingBottom:"0.1rem"}}>It is a taxable component</p>
                        </div>
                        <div style={{paddingTop:"0.5rem", marginLeft:"23rem"}}>
                            <Radio />
                        </div>
                    </div>
                    <p className="gen4" style={{paddingBottom:"0.1rem"}}>The income tax amount will be divided equally and deducted every month across the financial year.</p>
                </div>
                <div className="EPF" style={{width:"82%", marginLeft:"4rem", marginTop:"1rem"}}>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{paddingTop:"0.5rem"}}>
                            <p className="gen4" style={{paddingBottom:"0.1rem"}}>Calculate on pro-rata basis</p>
                        </div>
                        <div style={{paddingTop:"0.5rem", marginLeft:"22.3rem"}}>
                            <Radio />
                        </div>
                    </div>
                    <p className="gen4" style={{paddingBottom:"0.1rem"}}>Pay will be adjusted based on employee working days.</p>
                </div>
                <div className="EPF" style={{width:"82%", marginLeft:"4rem", marginTop:"1rem"}}>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{paddingTop:"0.5rem"}}>
                            <p className="gen4" style={{paddingBottom:"0.1rem"}}>Contribute to Insurance & Fund</p>
                        </div>
                        <div style={{paddingTop:"0.5rem", marginLeft:"20.2rem"}}>
                            <Radio />
                        </div>
                    </div>
                    <p className="gen4" style={{paddingBottom:"0.1rem"}}>This component will be contributed to Insurance & Fund.</p>
                </div>
                <div style={{display:"flex",flexDirection:"row", justifyContent:"center", marginTop:"1rem"}}>
                    <Link to="/Payroll/ComplienceComponent/ProfessionalTax/Allowances">
                    <div>
                        <button className="editpay5">Confirm</button>
                    </div>
                    </Link>
                    <Link to="/Payroll/ComplienceComponent/ProfessionalTax/Allowances">
                    <div style={{marginLeft:"1rem"}}>
                        <button className="editpay5">Cancel</button>
                    </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
export default Payroll;