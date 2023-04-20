import React, { useState } from "react";
import profileimg from "../../images/Ellipse 58.png";
import "../../Activity.css";

function ProfileNav() {
  return (
    <div className="pro-1">
      <div className="pro-2" style={{zIndex:"-1"}} >
        <div>
        <img
          src={profileimg}
          className="img-fluid pro-img"
          style={{ height: "115px", width: "115px", marginLeft:"2rem" }}
        />
         <div>
                <p className="pro-det" style={{marginLeft:"1rem", justifyContent:"center", textAlign:"center"}}>
                MRIDUL BHATIA <br /> CEO / Owner / Founder
                </p>
        </div>
        </div>
                <div className="pro-det" style={{marginLeft:"42rem", fontFamily:"gorditas", color:"#E0791B", marginTop:"0.5rem"}}>
                    <p >REVIEW INFO</p>
                </div>
      </div>
      <div style={{display:"flex", flexDirection:"row"}}>
                    <div className="pro-det" style={{display:"flex", flexDirection:"column", marginLeft:"15rem", marginTop:"-9.5rem"}}>
                        <div>
                            <p>Manager</p>
                        </div>
                        <div>
                            <p>Department</p>
                        </div>
                        <div>
                            <p>Office</p>
                        </div>
                    </div>
                    <div className="pro-det" style={{display:"flex", flexDirection:"column", marginLeft:"3rem", marginTop:"-9.5rem"}}>
                        <div>
                            <p>Sumit Sugathan</p>
                        </div>
                        <div>
                            <p>Beyond Human Resource</p>
                        </div>
                        <div>
                            <p>Beyond Human Resource</p>
                        </div>
                    </div>
                    <div className="pro-det" style={{display:"flex", flexDirection:"column", marginLeft:"3rem", marginTop:"-10.7rem", fontSize:"13px",}}>
                        <div >
                            <p>Start - Due date</p>
                        </div>
                        <div style={{marginTop:"-0.5rem"}}>
                            <p>05 Apr 2022 - 07 Apr 2022</p>
                        </div>
                        <div style={{marginTop:"-0.5rem"}}>
                            <p>Review Under Period</p>
                        </div>
                        <div style={{marginTop:"-0.5rem"}}>
                            <p>04 Apr 2022 - 05 Apr 2022</p>
                        </div>
                    </div>

            </div>
    </div>
  );
}
export default ProfileNav;