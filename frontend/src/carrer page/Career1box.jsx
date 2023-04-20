import React from "react";
import "./career.css"
import sc from "../images/boxdata.png"

function box(){
    return(
    <div>
        <div className="Career2">
            <div style={{display:"flex", flexDirection:"row"}}>
                <div>
                    <img src={sc} alt="sa" className="Career2ci" />
                </div>
                <div className="Care">
                    <p style={{fontFamily:"gorditas",color:"#E0791B"}} className="care3">Google Inc. <span className="care1">Today 08:45 PM</span></p>
                    <p style={{marginLeft:"2rem", marginTop:"-0.8rem",fontWeight:"700"}}>UX Designer</p>
                    <p style={{marginLeft:"2rem", marginTop:"-0.8rem", fontSize:"12px"}}>Experienced User Interface Designer with a demonstrated history of working in the information technology and services industry. Skilled in Microsoft Word, Figma,</p>
                </div>
            </div>
        </div>
    </div>
    );
}
export default box