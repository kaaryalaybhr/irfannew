import React from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";


function Setting(){
    return(
        <div>
            <div className="setting7-1">
                <div className="setting7-2">
                    <div style={{justifyContent:"center", textAlign:"center", color:"#E0791B", fontFamily :"Gorditas", marginTop:"0.5rem"}}>
                        <p>NEW DEPARTMENT</p>
                    </div>
                    <hr style={{width:"95%", marginLeft:"1rem", marginTop:"-0.5rem"}}/>
                    <div style={{marginLeft:"1rem", fontFamily:"inter"}}>
                        <p>Department Name <span style={{color:"red"}}>*</span></p>
                    </div>
                    <div>
                    <input type="text" placeholder="New Department" className="setting4-2"style={{width:"550px", marginLeft:"1rem"}}   />
                    </div>
                    <div style={{marginLeft:"1rem", fontFamily:"inter", marginTop:"1rem"}}>
                        <p>Parent Department <span style={{color:"red"}}>*</span></p>
                    </div>
                    <div>
                    <input type="text" placeholder="Parent Department" className="setting4-2"style={{width:"550px", marginLeft:"1rem"}}   />
                    </div>
                    <div style={{marginLeft:"1rem", fontFamily:"inter", marginTop:"1rem"}}>
                        <p>Discription</p>
                    </div>
                    <div>
                        <textarea name="" id="" cols="72" rows="6" style={{marginLeft:"1rem", border:"1px solid rgba(0, 0, 0, 0.1)", backgroundColor:"#f8f9fb"}}>
                        </textarea>
                    </div>
                    <div style={{display:'flex', flexDirection:"row"}}>
                        <div style={{marginTop:"1rem", marginLeft:"7rem"}}>
                            <Link to="/Setting6">
                                <button className="setting3-3">Confirm</button>
                            </Link>
                        </div>
                        <div style={{marginTop:"1rem",marginLeft:"14rem"}}>
                            <Link to="/Setting6">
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