import React from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";


function Setting(){
    return(
        <div>
            <div className="setting22-1">
                <div className="setting25-1">
                    <div style={{justifyContent:"center", textAlign:"center", fontFamily:"gorditas", color:"#E0791B", marginTop:"0.5rem"}}>
                        <p>Edit Role</p>
                    </div>
                    <hr style={{marginTop:"0.5rem"}}/>
                    <p style={{fontFamily:"inter", marginLeft:"2rem"}}> Role Name <span style={{color:"red"}}>*</span></p>
                    <input type="text" placeholder="HR Admin" className="setting22-3" />
                    <p style={{fontFamily:"inter", marginLeft:"2rem", marginTop:"1rem"}}>Discription </p>
                    <textarea placeholder="HR can manage recruitment, then manage employee profiles, time-off, assigned checklists and reports." className="setting25-2">
                    </textarea>
                    <div style={{display:'flex', flexDirection:"row", marginBottom:"2rem"}}>
                        <div style={{marginTop:"2rem", marginLeft:"7rem", marginBottom:"2rem"}}>
                            <Link to="#">
                                <button className="setting3-3">Confirm</button>
                            </Link>
                        </div>
                        <div style={{marginTop:"2rem",marginLeft:"15rem"}}>
                            <Link to="#">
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