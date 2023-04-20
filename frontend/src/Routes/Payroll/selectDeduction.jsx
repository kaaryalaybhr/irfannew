import React, {useState} from "react";
import "./Payroll.css";
import Radio from "../../Assets/Radio";

function payroll(){
    return(
        <div className="editpay" style={{height:"100vh"}}>
            <div className="editpay1" style={{marginTop:"10%"}}>
                <p className="gen3">Select Deduction Components</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div className="tax1" style={{width:"94%", marginLeft:"1rem"}}>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginTop:"2rem", marginLeft:"2.5rem"}}>
                            <Radio />       
                        </div>
                        <div>
                            <p className="gen1" style={{width:"100px",marginLeft:"1.5rem"}}>Name</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"110px",marginLeft:"1.5rem"}}>Pro-rata</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"110px",marginLeft:"1.5rem"}}>Taxable</p>
                        </div>
                        <div>
                            <p className="gen1" style={{width:"195px",marginLeft:"1.5rem"}}>Contribute to Insurance</p>
                        </div>
                    </div>
                    <hr style={{width:"96%", marginLeft:"0.7rem", marginTop:"0.5rem"}}/>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{marginTop:"0rem", marginLeft:"2.5rem"}}>
                            <Radio />
                        </div>
                        <div style={{marginLeft:"2rem"}}>
                            <p style={{fontFamily:"inter"}}>Basic Salary</p>
                        </div>
                        <div style={{marginLeft:"4rem"}}>
                            <p style={{fontFamily:"inter"}}>Yes</p>
                        </div>
                        <div style={{marginLeft:"7rem"}}>
                            <p style={{fontFamily:"inter"}}>Yes</p>
                        </div>
                        <div style={{marginLeft:"7rem"}}>
                            <p style={{fontFamily:"inter"}}>Yes • ESI, EPF</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default payroll;
