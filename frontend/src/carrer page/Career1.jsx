import React from "react";
import "./career.css";
import logo from "../images/logo1 1.png";
import Data from "./data";
import Box from "./Career1box";
import sc from "../images/asfsad 12.png"


function Career(){
    return(
    <div style={{overflow:"hidden"}}>
        <div style={{display:"flex", flexDirection:"row"}}>
        <div className="Career1">
            <div>
                <img src={logo} className="logo" />
            </div>
            <div style={{display:"flex", flexDirection:"row"}}>
                <div className="carrer3">
                    <Data />
                </div>
            </div>
        </div>
        <div className="Career1" style={{width:"38rem", backgroundColor:"#FFF", marginTop:"-1rem"}}>
            <div>
                <input type="Search" placeholder="Search" className="carrer1" />
            </div>
            <div className="care4">
                <Box />
                <Box />
                <Box />
                <Box />
                <Box />
                <Box />
                <Box />
            </div>
        </div>
        <div className="care5">
            <div>
                <p className="care6"><img src={sc} alt="s" style={{width:"90px"}}/></p>
                <p style={{fontFamily:"gorditas",color:"#E0791B", marginLeft:"15.5rem", marginTop:"-1rem"}} className="care3">Google Inc. <br /> 
                <span className="care1" style={{marginLeft:"-0.4rem", fontWeight:"700"}}>UX Designer</span></p>
                <div style={{fontSize:"12px", marginTop:"-0.5rem",marginLeft:"1rem"}}>
                <p style={{color:"black", fontWeight:700,}}>Experience: <span style={{color:"black",fontFamily:"inter",fontWeight:"400"}}>2 to 4 years</span></p>
                <p style={{color:"black", fontWeight:700,marginTop:"-1rem"}}>Type: <span style={{color:"black",fontFamily:"inter",fontWeight:"400"}}>Full Time</span></p>
                <p style={{color:"black", fontWeight:700,marginTop:"-1rem"}}>Location: <span style={{color:"black",fontFamily:"inter",fontWeight:"400"}}>Noida</span></p>
                <p style={{color:"black", fontWeight:700,marginTop:"-1rem"}}>Notice Period: <span style={{color:"black",fontFamily:"inter",fontWeight:"400"}}> Immediate/15 days</span></p>
                <p style={{color:"black", fontWeight:700,marginTop:"-1rem"}}>Budget: <span style={{color:"black",fontFamily:"inter",fontWeight:"400"}}> As per Company Norms</span></p>
                <p style={{color:"black", fontWeight:700,marginTop:"-0.5rem"}}>Responsibilities:</p>
                    <p style={{color:"black",marginTop:"-1rem"}}>* Plan and execution retail marketing activities locally and regionally i.e. 
                        BTL activities, store branding, and trade partner’s events and product video activations.:</p>
                    <p style={{color:"black",marginTop:"-1rem"}}>* Prepare and circulate promotion videos of offers, schemes, and announcements for franchisee partners.</p>
                    <p style={{color:"black",marginTop:"-1rem"}}>* Create & enhance brand visibility for the general trade channel.</p>
                    <p style={{color:"black",marginTop:"-1rem"}}>* Responsible to execute communication, offers & creative for BTL collaterals, print materials, creatively adapts & video development.</p>
                    <p style={{color:"black",marginTop:"-1rem"}}>* Responsible for Agency coordination for designs and prints & internally with the logistics team for dispatch of all brand & product-related POS materials.</p>
                <p style={{color:"black", fontWeight:700,marginTop:"-0.5rem"}}>Requirements and skills:</p>
                <p style={{color:"black",marginTop:"-1rem"}}>* Educational qualification – Any graduate</p>
                <p style={{color:"black",marginTop:"-1rem"}}>* Industry background – Any</p>
                <p style={{color:"black",marginTop:"-1rem"}}>* Work experience – Well versed with BTL Marketing</p>
                <p style={{color:"black",marginTop:"-1rem"}}>* Communication skills – Excellent, both written and verbal.</p>
                <p style={{color:"black", fontWeight:700,marginTop:"-0.5rem"}}>Competencies:</p>
                <p style={{color:"black",marginTop:"-1rem"}}>* Strong interpersonal skills to be able to deal with people at all levels</p>
                <p style={{color:"black",marginTop:"-1rem"}}>* A go-getter person with a positive attitude</p>
                <p style={{color:"black",marginTop:"-1rem"}}>* Good networking skills</p>
                <p style={{color:"black",marginTop:"-1rem"}}>* Excellent persuasion skill</p>
                </div>
                <div style={{display:"flex",flexDirection:"row"}}>
                    <div>
                        <button className="care7">Apply Now</button>
                    </div>
                    <div>
                        <button className="care7" style={{marginLeft:"2rem"}}>Message</button>
                    </div>
                </div>  
            </div>
        </div>
    </div>
    </div>
    );
}
export default Career;