import React, {useState} from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";


function Setting(){
    const [value,setvalue] = useState("Account Manager")

    return(
        <div>
            <div className="setting3-1">
                <div className="setting3-2" style={{height:"30%"}}>
                    <div style={{justifyContent:"center", textAlign:"center", marginTop:"0.5rem"}}>
                        <p style={{color:"#E0791B", fontFamily:"gorditas"}}>Edit Job Title</p>
                    </div>
                    <hr style={{width:"93%", marginLeft:"1rem", marginTop:"-0.5rem"}}/>
                    <div style={{marginTop:"2rem"}}>
                        <input type="text" 
                            name="Account Manager"
                            value={value}
                            onChange={(e) => {
                            setvalue(e.target.value)
                            }} className="setting4-2" style={{width:"490px"}} 
                        />
                    </div>
                    <div style={{display:'flex', flexDirection:"row"}}>
                        <div style={{marginTop:"2rem", marginLeft:"4.5rem"}}>
                            <Link to="/Setting8">
                                <button className="setting3-3">Confirm</button>
                            </Link>
                        </div>
                        <div style={{marginTop:"2rem",marginLeft:"14rem"}}>
                            <Link to="/Setting8">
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