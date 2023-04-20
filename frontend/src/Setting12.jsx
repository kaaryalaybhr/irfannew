import React, {useState} from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";
import ellipse49 from './images/Ellipse 49.png';
import ellipse50 from './images/Ellipse 50.png'
import { FaSadCry } from "react-icons/fa";
import { cs } from "date-fns/locale";
import userEvent from "@testing-library/user-event";


function Setting(){
    const [image2, setimage2] = useState(ellipse49);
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
        const [boots1, setboots1] = useState(false);
        const [image21, setimage21] = useState(ellipse50);
      
        const changes11 = () => {
          
         
          
      
        };
        const [boots12, setboots12] = useState(false);
        const [image22, setimage22] = useState(ellipse50);
      
        const changes22 = () => {
         
          
         
        };
  const date = new Date();
  const futureDate = date.getDate() + 3;
  date.setDate(futureDate);
  const defaultValue = date.toLocaleDateString("en-CA");

  const details =[
    {
        id: 1,
        name: "Monday",
        role: "sac",
        asacd: "wdac",
        sca: "cs",
    },
    {
        id: 2,
        name: "Tuesday",
        role: "sac",
        asacd: "wdac",
        sca: "cs",
    },
    {
        id: 3,
        name: "Wednesday",
        role: "sac",
        asacd: "wdac",
        sca: "cs",
    },
    {
        id: 4,
        name: "Friday",
        role: "sac",
        asacd: "wdac",
        sca: "cs",
    },
    {
        id: 5,
        name: "Saturday",
        role: "sac",
        asacd: "wdac",
        sca: "cs",
    },
    {
        id: 6,
        name: "Sunday",
        role: "sac",
        asacd: "wdac",
        sca: "cs",
    },
  ]

    return(
        <div>
            <div className="setting12-1">
                <div className="setting12-2">
                    <div style={{justifyContent:"center", textAlign:"center", marginTop:"0.5rem", fontFamily:"gorditas", color:"#E0791B"}}>
                        <p style={{fontSize:"22px"}}>Duplicate Work Schedule</p>
                    </div>
                    <hr style={{marginLeft:"0.5rem", marginTop:"-0.5rem", width:"98%"}}/>
                    <div style={{marginLeft:"2rem"}}>
                        <div style={{marginTop:"0.5rem", fontFamily:"inter", color:"#000000", marginLeft:"0.5rem"}}>
                            <p>Schedule Name <span style={{color:"red"}}>*</span></p>
                            <input type="text" placeholder="Duplicate - Mon-Fri, Duration 40 hours/week" className="setting12-3"/>
                        </div>
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{marginTop:"1rem", fontFamily:"inter", color:"#000000", marginLeft:"0.5rem"}}>
                                <p>Effective from <span style={{color:"red"}}>*</span></p>
                            </div>
                            <div style={{marginTop:"1rem", fontFamily:"inter", color:"#000000", marginLeft:"16.5rem"}}>
                                <p>Standard working hours/day<span style={{color:"red"}}>*</span></p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div>
                                <input
                                id="dateRequired"
                                type="date"
                                name="dateRequired"
                                defaultValue={defaultValue}
                                // className="timeoff-dateinput"/>/
                                className="setting12-4"
                                />
                            </div>
                            <div>
                                <input
                                type="time" 
                                className="setting12-4"
                                style={{marginLeft:"5rem"}}/>
                            </div>
                        </div>
                        <p style={{marginTop:"1rem", fontFamily:"inter", color:"#000000", marginLeft:"0.5rem"}}>Schedule type</p>
                            <img
                            src={image2}
                            name="1" style={{marginLeft:"0.5rem"}}
                            onClick={(e) => changes1(e.target.name)} />
                        <span style={{marginTop:"1rem", fontFamily:"inter", color:"#000000", marginLeft:"0.5rem"}}>Duration-based</span>
                        <div style={{marginLeft:"0.5rem", marginTop:"0.5rem"}}>
                            <input type="text" placeholder="Schedule based on a duration without a start and end time. Any time clocked will be counted as paid time." 
                            className="setting12-3"/>
                        </div>
                        <div style={{marginTop:"0.5rem"}}>
                            <Link to="/Setting13">
                            <img
                                src={image21}
                                name="2" style={{marginLeft:"0.5rem"}}
                                onClick={(e) => changes1(e.target.name)} />
                            </Link>
                            <span style={{marginTop:"1rem", fontFamily:"inter", color:"#000000", marginLeft:"0.5rem"}}>Clock-based</span>
                            <div style={{marginLeft:"0.5rem", marginTop:"0.5rem"}}>
                                <input type="text" placeholder="Schedule with a fixed start and end time. Only time clocked during the schedule will be counted as paid time." 
                                className="setting12-3"/>
                            </div>
                        </div>
                        <div style={{justifyContent:"center", textAlign:"center", marginTop:"1rem", fontFamily:"inter"}}>
                            <p>Working Time</p>
                        </div>
                        <div className="setting12-5">
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div className="setting12-6" style={{justifyContent:"center", textAlign:"center", marginTop:"1rem", fontFamily:"inter"}}>
                                    <p style={{marginTop:"0.5rem"}}>Working day</p>
                                </div>
                                <div className="setting12-6" style={{justifyContent:"center", textAlign:"center", marginTop:"1rem", fontFamily:"inter"}}>
                                    <p style={{marginTop:"0.5rem"}}>Time</p>
                                </div>
                                <div className="setting12-6" style={{justifyContent:"center", textAlign:"center", marginTop:"1rem", fontFamily:"inter"}}>
                                    <p style={{marginTop:"0.5rem"}}>Break Time</p>
                                </div>
                                <div className="setting12-6" style={{justifyContent:"center", textAlign:"center", marginTop:"1rem", fontFamily:"inter"}}>
                                    <p style={{marginTop:"0.5rem"}}>Total Time</p>
                                </div>
                            </div>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.5rem"}}>
                                        <p>Monday</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.5rem"}}>
                                        <p>Tuesday</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.5rem"}}>
                                        <p>Wednesday</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.5rem"}}>
                                        <p>Thursday</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.5rem"}}>
                                        <p>Friday</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.5rem"}}>
                                        <p>Saturday</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.5rem"}}>
                                        <p>Sunday</p>
                                    </div>
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>09:30 - 18:30</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>09:30 - 18:30</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>09:30 - 18:30</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>09:30 - 18:30</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>09:30 - 18:30</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>09:30 - 18:30</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>09:30 - 18:30</p>
                                    </div>
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>00:00 - 00:00</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>00:00 - 00:00</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>00:00 - 00:00</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>00:00 - 00:00</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>00:00 - 00:00</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>00:00 - 00:00</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"3.7rem"}}>
                                        <p>00:00 - 00:00</p>
                                    </div> 
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"5.2rem"}}>
                                        <p>9h 00m</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"5.2rem"}}>
                                        <p>9h 00m</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"5.2rem"}}>
                                        <p>9h 00m</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"5.2rem"}}>
                                        <p>9h 00m</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"5.2rem"}}>
                                        <p>9h 00m</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"5.2rem"}}>
                                        <p>9h 00m</p>
                                    </div>
                                    <div style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"5.2rem"}}>
                                        <p>9h 00m</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                            <div style={{display:'flex', flexDirection:"row"}}>
                                <div style={{marginTop:"0rem", marginLeft:"10rem"}}>
                                    <Link to="/Setting11">
                                        <button className="setting3-3">Confirm</button>
                                    </Link>
                                </div>
                                <div style={{marginTop:"0rem",marginLeft:"14rem"}}>
                                    <Link to="/Setting11">
                                        <button className="setting3-3">Cancel</button>
                                    </Link>
                                </div>
                            </div>  
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Setting;