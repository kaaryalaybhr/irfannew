import React, {useState} from "react";
import "./Payroll.css";
import { Link } from "react-router-dom";

function payroll(){
    return(
        <div className="editpay">
            <div className="editpay1">
                <p className="gen3">Edit Pay Cycle</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{display:"flex", flexDirection:"column", marginLeft:"3rem"}}>
                        <div>
                            <p className="gen4">Name <span style={{color:"red"}}>*</span></p>
                        </div>
                        <div>
                            <p className="gen4">Discription</p>
                        </div>
                        <div>
                            <p className="gen4">Effective From <span style={{color:"red"}}>*</span></p>
                        </div>
                        <div>
                            <p className="gen4">Repeat Every <span style={{color:"red"}}>*</span></p>
                        </div>
                        <div>
                            <p className="gen4">Cut-off Date <span style={{color:"red"}}>*</span></p>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"column", marginLeft:"5rem"}}>
                        <div>
                            <input type="text" placeholder="BHR Pay" className="editpay3" />
                        </div>
                        <div style={{marginTop:"1.5rem"}}>
                            <input type="text" placeholder="Discription" className="editpay3" />
                        </div>
                        <div style={{marginTop:"1.5rem"}}>
                            <input type="text" placeholder="31 July 2022" className="editpay3" />
                        </div>
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{marginTop:"1.5rem"}}>
                                <input type="text" placeholder="1" className="editpay3" style={{width:"200px"}} />
                            </div>
                            <div style={{marginTop:"1.5rem", marginLeft:"3rem"}}>
                                <input type="text" placeholder="Month" className="editpay3" style={{width:"200px"}} />
                            </div>
                        </div>
                        <div style={{marginTop:"1.5rem"}}>
                            <input type="text" placeholder="Day 28" className="editpay3" />
                        </div>
                    </div>
                </div>
                <p className="gen3">Who’s In Charge</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{display:"flex", flexDirection:"column", marginLeft:"3rem"}}>
                        <div>
                            <p className="gen4">Person In Charge <span style={{color:"red"}}>*</span></p>
                        </div>
                        <div>
                            <p className="gen4">Review Before Cut-off Date <span style={{color:"red"}}>*</span></p>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"column", marginLeft:"5rem"}}>
                        <div>
                            <input type="text" placeholder="BHR Pay" className="editpay3" style={{width:"350px"}}/>
                        </div>
                        <div style={{marginTop:"1.5rem"}}>
                            <input type="text" placeholder="31 July 2022" className="editpay3" style={{width:"350px"}} />
                        </div>
                    </div>
                </div>
                <p className="gen3">Eligibility</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"3rem"}}>
                        <p className="gen4">Person In Charge <span style={{color:"red"}}>*</span></p>
                    </div>
                    <div style={{marginLeft:"5rem"}}>
                        <input type="text" placeholder="31 July 2022" className="editpay3" style={{width:"425px"}} />
                    </div>
                </div>
                <p className="editpay4">Your person in charge in attendance setting will receive a reminder to approve the attendance cycle</p>
                <div style={{display:"flex",flexDirection:"row", justifyContent:"center"}}>
                    <Link to="/Payroll/Paycycle">
                    <div>
                        <button className="editpay5">Confirm</button>
                    </div>
                    </Link>
                    <Link to="/Payroll/Paycycle">
                    <div style={{marginLeft:"1rem"}}>
                        <button className="editpay5">Cancel</button>
                    </div>
                    </Link>
                </div>
            </div>

        </div>
    );
}
export default payroll;
