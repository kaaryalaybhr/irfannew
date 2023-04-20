import React from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";
import './Setting.css';


function Setting(){
    return(
        <div>
            <div className="setting12-1">
                <div className="setting35-2">
                    <div style={{justifyContent:"center", textAlign:"center", marginTop:"0.5rem"}}>
                        <p style={{color:"#E0791B", fontFamily:"gorditas"}}>Delete Role</p>
                    </div>
                    <hr style={{width:"93%", marginLeft:"1rem", marginTop:"-0.5rem"}}/>
                    <div className="setting35-1" >
                        <p style={{color:"#BBBBBF", fontSize:"14px", paddingLeft:"1rem"}}>There are some employees assigned to HR Admin role
                           and they will immediately lose permissions. Are you sure you want to permanently delete it?</p>
                    </div>
                    <div style={{display:'flex', flexDirection:"row"}}>
                        <div style={{marginTop:"1.2rem", marginLeft:"4.5rem"}}>
                            <Link to="#">
                                <button className="setting3-3">Confirm</button>
                            </Link>
                        </div>
                        <div style={{marginTop:"1.2rem",marginLeft:"14rem"}}>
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