import React from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";


function Setting(){
    return(
        <div>
            <div className="setting12-1">
                <div className="setting3-2">
                    <div style={{justifyContent:"center", textAlign:"center", marginTop:"0.5rem"}}>
                        <p style={{color:"#E0791B", fontFamily:"gorditas"}}>Delete Work Scheduled</p>
                    </div>
                    <hr style={{width:"93%", marginLeft:"1rem", marginTop:"-0.5rem"}}/>
                    <div style={{display:'flex', flexDirection:"row"}}>
                        <div style={{marginTop:"3rem", marginLeft:"4.5rem"}}>
                            <Link to="/Setting11">
                                <button className="setting3-3">Confirm</button>
                            </Link>
                        </div>
                        <div style={{marginTop:"3rem",marginLeft:"14rem"}}>
                            <Link to="/Setting11">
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