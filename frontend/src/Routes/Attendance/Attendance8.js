import React, { useState } from "react";
import {Link} from 'react-router-dom';
import './Attendance4.css';
import c from "../../images/star 1.png";

function Attendance4() {
    const date = new Date();
  const futureDate = date.getDate() + 3;
  date.setDate(futureDate);
  const defaultValue = date.toLocaleDateString("en-CA");
 
  return (
    <div className="Atten4-1">
        <div className="Atten4-2">
            <div className="Atten4-3" style={{width:"600px", borderRadius:"20px"}}>
                <p className="Atten4-4">Confirm Attendance </p>
                <hr />
                <p style={{
                    fontSize:"13px", color:"#003666", fontFamily:"Inter"}}> 
                    Are You Sure To Confirm The Attendance Records From 22 Jun 2022 To 04 Jul 2022? 
                    </p>
                <p style={{
                    marginLeft:"-26rem", marginTop:"-1rem", fontFamily:"Gorditas", color:"#003666", fontSize:"16px"}}> 
                    <img src={c} style={{width:"20px", height:"20px", marginTop:"-0.5rem"}}/> 
                    Muskan Bhatia 
                    </p>
                    <div className="Atten6-1">

                    </div>
                    <div className="testing-btn" style={{paddingTop:"6%"}}>
            
            <Link
                  to="/Attendance12"
                  style={{ textDecoration: "none", color: "white" }}
                >
                  <button className="testing-button">
               
                  Confirm
               
              </button>
              </Link>
              <Link
                  to="/Attendance12"
                  style={{ textDecoration: "none", color: "white" }}
                >
              <button className="testing-button">
                {" "}
              
                  Cancel
               {" "}
              </button>
              </Link>
            </div>
            </div>

                </div>
                </div>
              
  );
}
export default Attendance4;