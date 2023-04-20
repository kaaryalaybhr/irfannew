import React, {useState} from "react";
import "./Payroll.css";
import { Link } from "react-router-dom";
import Radio from "../../Assets/Radio.jsx";
import ellipse49 from '../../images/Ellipse 49.png';
import ellipse50 from '../../images/Ellipse 50.png';

function Payroll(){
    const [image2, setimage2] = useState(ellipse50);
    const [image21, setimage21] = useState(ellipse50);
    const [image22, setimage22] = useState(ellipse50);

    const changes1 = (e) => {
        console.log(e);
        if(e=='1'){
            setimage2(ellipse49) 
            setimage21(ellipse50);
            setimage22(ellipse50);
          }
           if (e == "2") {
             setimage2(ellipse50);
             setimage21(ellipse49);
             setimage22(ellipse50);
           }
            if (e == "3") {
              setimage2(ellipse50);
              setimage21(ellipse50);
              setimage22(ellipse49);
            }
        };
    return(
        <div className="editpay">
            <div className="editpay1">
                <p className="gen3">Edit EPF</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div style={{display:"flex", flexDirection:"row", marginLeft:"2rem"}}>
                    <div>
                        <p className="gen4">Deduction Cycle</p>
                    </div>
                    <div style={{marginLeft:"3rem"}}>
                        <input type="text" placeholder="Monthly" className="editpay3" style={{width:"480px"}} />
                    </div>
                </div>
                <p className="gen3">EPF Contribution</p>
                <hr  style={{width:"96%", marginLeft:"0.7rem", marginTop:"-0.5rem"}}/>
                <div className="EPF">
                    <div style={{display:"flex", flexDirection:"row", }}>
                        <div style={{marginTop:"1rem"}}>
                            <p className="cyc2">Method 1</p>
                        </div>
                        <div style={{marginLeft:"1rem", marginTop:"1rem"}}>
                        <img src={image2} name="1" onClick={(e) => changes1(e.target.name)}/>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row", }}>
                        <div style={{display:"flex", flexDirection:"column", }}>
                            <div>
                                <p className="gen4" style={{paddingBottom:"0.1rem"}}>Employee's Contribution</p>
                            </div>
                            <div>
                                <p className="gen4"style={{paddingBottom:"0.1rem"}}>Employee's Contribution</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column",marginLeft:"4rem" }}>
                            <div>
                                <p className="gen4" style={{paddingBottom:"0.1rem"}}>12% of Actual PF Wage </p>
                            </div>
                            <div>
                                <p className="gen4"style={{paddingBottom:"0.1rem"}}>12% of Actual PF Wage </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="EPF" style={{marginTop:"1rem"}}>
                    <div style={{display:"flex", flexDirection:"row", }}>
                        <div style={{marginTop:"1rem"}}>
                            <p className="cyc2">Method 2</p>
                        </div>
                        <div style={{marginLeft:"1rem", marginTop:"1rem"}}>
                            <img src={image21} name="2" onClick={(e) => changes1(e.target.name)}/>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row", }}>
                        <div style={{display:"flex", flexDirection:"column", }}>
                            <div>
                                <p className="gen4" style={{paddingBottom:"0.1rem"}}>Employee's Contribution</p>
                            </div>
                            <div>
                                <p className="gen4"style={{paddingBottom:"0.1rem"}}>Employee's Contribution</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column",marginLeft:"4rem" }}>
                            <div>
                                <p className="gen4" style={{paddingBottom:"0.1rem"}}>12% of Actual PF Wage </p>
                            </div>
                            <div>
                                <p className="gen4"style={{paddingBottom:"0.1rem"}}>3.67% of PF Wage restricted at ₹ 15000 </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="EPF" style={{marginTop:"1rem"}}>
                    <div style={{display:"flex", flexDirection:"row", }}>
                        <div style={{marginTop:"1rem"}}>
                            <p className="cyc2">Method 3</p>
                        </div>
                        <div style={{marginLeft:"1rem", marginTop:"1rem"}}>
                            <img src={image22} name="3" onClick={(e) => changes1(e.target.name)}/>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row", }}>
                        <div style={{display:"flex", flexDirection:"column", }}>
                            <div>
                                <p className="gen4" style={{paddingBottom:"0.1rem"}}>Employee's Contribution</p>
                            </div>
                            <div>
                                <p className="gen4"style={{paddingBottom:"0.1rem"}}>Employee's Contribution</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"column",marginLeft:"4rem" }}>
                            <div>
                                <p className="gen4" style={{paddingBottom:"0.1rem"}}>12% of PF Wage restricted at ₹ 15000  </p>
                            </div>
                            <div>
                                <p className="gen4"style={{paddingBottom:"0.1rem"}}>3.67% of PF Wage restricted at ₹ 15000 </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div style={{display:"flex",flexDirection:"row", justifyContent:"center", marginTop:"1rem"}}>
                    <Link to="/Payroll/ComplienceComponent/EPF">
                    <div>
                        <button className="editpay5">Confirm</button>
                    </div>
                    </Link>
                    <Link to="/Payroll/ComplienceComponent/EPF">
                    <div style={{marginLeft:"1rem"}}>
                        <button className="editpay5">Cancel</button>
                    </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
export default Payroll;