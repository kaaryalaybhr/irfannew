import React, {useState} from "react";
import "./Payroll.css";
import Radio from "../../Assets/Radio";
import { Dropdown } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import DropdownItem from "react-bootstrap/esm/DropdownItem";
import { Link } from "react-router-dom";

function Payroll(){
    const dropMenuData=[
        { stateData:'Contractor',name:'Contractor'},
        { stateData:'HR',name:'HR'},
        { stateData:'Developer',name:'Developer'},
    ]
    const [Data, setData]=useState("Select Options");

    return(
        <div className="editpay" style={{height:"100vh"}}>
            <div className="editpay1" style={{marginTop:"10%"}}>
                <p className="gen3" style={{color:"#003666"}}>Assign Employees to Mridul bhatia</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <p style={{fontFamily:"gorditas", marginLeft:"3%", color:"#e0791B"}}>Eligibility</p>
                <p style={{fontFamily:"inter", marginLeft:"3%", color:"#003666"}}>Applicable for</p>
                <Dropdown>
                    <DropdownToggle className="Pay2" id="dropdown-basic" style={{width:"45rem", marginTop:"-0.5rem", marginLeft:"2%", marginBottom:"1rem"}}>
                        {Data}
                    </DropdownToggle>
                    <DropdownMenu style={{ color: "black", marginLeft: "42rem"}}>
                    {dropMenuData.map((item,index)=>{
                            return(
                            <DropdownItem key={index} onClick={() => setData(`${item.stateData}`)} className="recruit__dropdown"href="#/action-1" style={{ color: item.name=='HR'?"red":"black" }}>
                           {item.name=='HR'?
                           (
                            <Link to={item.name=='HR'?'/del':'/home'} style={{textDecoration:"none", color:"black"}}>
                            {item.name}
                            </Link>
                           )
                        :
                        
                        item.name
                        }
                           
                           </DropdownItem>
                            )
                        })}
                    </DropdownMenu>
                </Dropdown>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginLeft:"11rem"}}>
                        <button className="NewPolicy1" style={{background:"#003666", color:"white", width:"130px"}}> Confirm </button>
                    </div>
                    <div style={{marginLeft:"2rem"}}>
                        <button className="NewPolicy1" style={{background:"#003666", color:"white", width:"130px"}}>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Payroll;
