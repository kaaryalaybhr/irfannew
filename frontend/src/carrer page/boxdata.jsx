import React from "react";
import "./career.css"
import box from "../images/boxdata.png";

function boxdata(){
    const data=[
        {name:"Experienced User Interface Designer with a demonstrated history of working in the information technology and services industry. Skilled in Microsoft Word, Figma, Web Design, Adobe Photoshop, and User Experience Design (UED) & User Interface Design (UID)",
        text:"Full Time"},
        {text:"Min.1 Year"},{text:"Senior Level"}
    ]
    const userNames = data.map(({ name }) => name);
    const texta = data.map(({ text })=> text);

    const renderListOfUserNames = (text) => {
        return text.map(text =><button className="carrer7">{text}</button>)
      }

    return(
        <div>
            <div>
                <div className="carrer5">
                    <img src={box} alt="a" style={{width:"45px", height:"45px", marginTop:"0.2rem"}} />
                </div>
                <div style={{marginLeft:"-8rem"}}>
                    <p className="Find" style={{fontSize:"15px", marginTop:"3%", color:"#E0791B"}}>UI/UX Designer</p>                        
                </div>
                <div className="carrer6">
                   {userNames}
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            {renderListOfUserNames(texta)}
                        </div>
                </div>
                <button className="carrer2" style={{fontFamily:"gorditas", width:"7rem",height:"2rem", marginLeft:"5rem",
                 marginTop:"0.5rem", marginBottom:"0.2rem", fontSize:"12px",}}>Apply Now</button>
            </div>
        </div>
    )
}
export default boxdata;