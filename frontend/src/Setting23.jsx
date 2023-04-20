import React from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";


function Setting(){
    return(
        <div>
            <div className="setting22-1">
                <div className="setting22-2">
                    <div style={{justifyConetnt:"center", textAlign:"center", fontFamily:"gorditas", color:"#E0791B", marginTop:"0.5rem"}}>
                        <p>Amount of subscription</p>
                    </div>
                    <hr  style={{marginTop:"0.5rem", opacity:0.1, width:"98%", marginLeft:"0.4rem"}}/>
                    <div style={{justifyConetnt:"center", textAlign:"center", fontFamily:"gorditas", color:"#E0791B", marginTop:"0.5rem"}}>
                        <p>Essentials Plan</p>
                    </div>
                    <div style={{ fontFamily:"inter", color:"#000000", marginLeft:"2rem"}}>
                        <p>Number of employees <span style={{color:"reb"}}>*</span></p>
                    </div>
                    <div>
                        <input type="text" placeholder="1" className="setting22-3" />
                    </div>
                    <div style={{ fontFamily:"inter", color:"#000000", marginLeft:"2rem", marginTop:"0.7rem"}}>
                        <p>Billing Cycle <span style={{color:"reb"}}>*</span></p>
                    </div>
                    <Link to="/Setting22" style={{textDecoration:"none", color:"#000000"}}>
                    <div className="setting22-3" style={{ fontFamily:"inter", paddingTop:"0.5rem"}}>
                        <p>Annual</p>
                    </div>
                    </Link>
                    <Link to="#" style={{textDecoration:"none", color:"#000000"}}>
                    <div className="setting22-3" style={{ backgroundColor:"#E0791B", fontFamily:"inter", paddingTop:"0.5rem", marginTop:"1rem"}}>
                        <p>Monthly</p>
                    </div>
                    </Link>
                    <div style={{display:'flex', flexDirection:"row", marginBottom:"2rem"}}>
                        <div style={{marginTop:"2rem", marginLeft:"7rem", marginBottom:"2rem"}}>
                            <Link to="/Setting21">
                                <button className="setting3-3">Confirm</button>
                            </Link>
                        </div>
                        <div style={{marginTop:"2rem",marginLeft:"15rem"}}>
                            <Link to="/Setting21">
                                <button className="setting3-3">Cancel</button>
                            </Link>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    )
}
export default Setting;