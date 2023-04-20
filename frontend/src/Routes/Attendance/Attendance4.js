import React, { useState } from "react";
import {Link} from 'react-router-dom';
import './Attendance4.css';

function Attendance4() {
    const date = new Date();
  const futureDate = date.getDate() + 3;
  date.setDate(futureDate);
  const defaultValue = date.toLocaleDateString("en-CA");
 
  return (
    <div className="Atten4-1">
        <div className="Atten4-2">
            <div className="Atten4-3">
                <p className="Atten4-4">Edit Paid Time </p>
                <hr />
                <div style={{display:"flex", flexDirection:"row"}}>
                        <div
                    className="rec-drop timeoff-date"
                    style={{
                        position: "relative",
                        left: "0%",
                        width:"40%",
                        marginLeft: "2%",
                        height: "43px",
                    }}
                    >
                    <input
                        id="dateRequired"
                        type="date"
                        name="dateRequired"
                        defaultValue={defaultValue}
                        className="timeoff-dateinput"/>
                    </div>
                    
                    
                        <input
                        type="time" 
                        className="rec-drop timeoff-date"
                        style={{
                          marginLeft: "0%",
                          left: "0%",
                          width:"40%",
                          marginLeft: "4%",
                          height: "43px",
                      }}/>
                        
                    </div>
                    <p style={{marginLeft:"-24rem", marginTop:"1rem", fontFamily:"Inter"}}>Note <span className="required-sym"></span></p>
                    <input
                        type="text"
                        class="form-control"
                        id="exampleInputEmail1"
                        aria-describedby="emailHelp"
                        placeholder="Note"
                        className="Atten4-6"
                        style={{ paddingLeft:"5%" }}
                    />
                    <div className="testing-btn" style={{paddingTop:"6%"}}>
            
            <Link
                  to="/Attendance3"
                  style={{ textDecoration: "none", color: "white" }}
                >
                  <button className="testing-button">
               
                  Confirm
               
              </button>
              </Link>
              <Link
                  to="/Attendance3"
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
