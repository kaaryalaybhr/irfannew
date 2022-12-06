import React from "react"
import image1 from "./images/asa.png"
import image2 from "./images/image.png"
import image3 from "./images/image.png"
import image4 from "./images/2.png"
import image5 from "./images/sa.png"
import image6 from "./images/image.png"
import image7 from "./images/image.png"
import image8 from "./images/image.png"
import "./Qrg.css"

function zoomin(){
    var myImg=document.getElementById("love")
    var currWidth=myImg.clientWidht;
    if(currWidth == 5000)
    {alert ("Maximum Zoom In level Reached. ");
}
else
{
myImg.style.width=(currWidth+40) + "px";
}
}
function zoomout()
{
    var myImg = document.getElementById("love")
    var currWidht= myImg.clientWidht;
    if (currWidht == 40)
    {
        alert ("Maximum Zoom out Level Reached.");
    }
    else
    {
        myImg.style.widht =(currWidht-40)+ "px";
    }
}
function QRG() {


return (
    
       
    <div class="tree">
       
        <ul>
            
            <li>
                <img src={image4} className="m" />
                <a href="#"><img src={image1} style={{width:"70px", height:"70px"}} /> <span style={{fontFamily:"gorditas"}}>BEYONG HUMAN RESOURCE</span></a>
                
        <ul>
            <li> 
                
            <img src={image5} className="m1" />
            <a href="#"> <span style={{height:"50px"}}><img src={image2 } className="c"/> <p style={{marginTop:"-3.8rem", fontSize:"20px"}}>SUMIT</p> <p style={{fontSize:"6px", marginLeft:"0rem", marginTop:"-1.1rem"}}>Director <br /> Management </p></span></a>
        <ul>
                <li>    
 <img src={image5} className="m1" style={{width:"25%"}} />
            <a href="#"> <span style={{height:"50px"}}><img src={image2 } className="c"/> <p style={{marginTop:"-3.8rem", fontSize:"20px"}}>MRIDUL</p> <p style={{fontSize:"6px", marginLeft:"0rem", marginTop:"-1.1rem"}}>UI/UX <br /> Designer </p></span></a>                <ul>
                
                <li>
                <img src={image5} className="m10"style={{width:"55%"}} />
            <a href="#"> <span style={{height:"50px", width:"80px"}}><img src={image2 } className="c1"/> </span></a>
                </li>
                <li>
                <img src={image5} className="m10"style={{width:"55%"}} />
            <a href="#"> <span style={{height:"50px", width:"80px"}}><img src={image2 } className="c1"/> </span></a>
                </li>
        </ul>
                </li>
                <li>
                <img src={image5} className="m1"  style={{width:"25%"}}/>
            <a href="#"> <span style={{height:"50px"}}><img src={image2 } className="c"/> <p style={{marginTop:"-3.8rem", fontSize:"20px"}}>PRIYA</p> <p style={{fontSize:"6px", marginLeft:"0rem", marginTop:"-1.1rem"}}>Hr <br /> Beyong Human Resource </p></span></a>                <ul>
                <li>
                <img src={image5} className="m10"style={{width:"55%"}} />
            <a href="#"> <span style={{height:"50px", width:"80px"}}><img src={image2 } className="c1"/> </span></a>
                </li>
                <li>
                <img src={image5} className="m10"style={{width:"55%"}} />
            <a href="#"> <span style={{height:"50px", width:"80px"}}><img src={image2 } className="c1"/> </span></a>
                </li>
        </ul>
                </li>
        </ul>
        </li>
                    <li>
                    <img src={image5} className="m1"  />
            <a href="#"> <span style={{height:"50px"}}><img src={image2 } className="c"/> <p style={{marginTop:"-3.8rem", fontSize:"20px"}}>MUSKAN</p> <p style={{fontSize:"6px", marginLeft:"0rem", marginTop:"-1.1rem"}}>Director <br /> Management </p></span></a>        <ul>
                    <li>
                    <img src={image5} className="m1" style={{width:"25%"}} />
            <a href="#"> <span style={{height:"50px"}}><img src={image2 } className="c"/><p style={{marginTop:"-3.8rem", fontSize:"20px"}}>MRIDUL</p> <p style={{fontSize:"6px", marginLeft:"0rem", marginTop:"-1.1rem"}}>UI/UX <br /> Designer </p></span></a>                        <ul>
                <li>
                <img src={image5} className="m10"style={{width:"55%"}} />
            <a href="#"> <span style={{height:"50px", width:"80px"}}><img src={image2 } className="c1"/> </span></a>                </li>
                <li>
                <img src={image5} className="m10"style={{width:"55%"}} />
            <a href="#"> <span style={{height:"50px", width:"80px"}}><img src={image2 } className="c1"/> </span></a>                </li>
        </ul>
                    </li>
                    <li>
                    <img src={image5} className="m1"style={{width:"25%"}} />
            <a href="#"> <span style={{height:"50px"}}><img src={image2 } className="c"/> <p style={{marginTop:"-3.8rem", fontSize:"20px"}}>MRIDUL</p> <p style={{fontSize:"6px", marginLeft:"0rem", marginTop:"-1.1rem"}}>UI/UX <br /> Designer </p></span></a>                        <ul>
                <li>
                <img src={image5} className="m10"style={{width:"55%"}} />
            <a href="#"> <span style={{height:"50px", width:"80px"}}><img src={image2 } className="c1"/> </span></a>                </li>
                <li>
                <img src={image5} className="m10"style={{width:"55%"}} />
            <a href="#"> <span style={{height:"50px", width:"80px"}}><img src={image2 } className="c1"/> </span></a>                </li>
        </ul>
                    </li>
                   
        </ul>
        </li>
        </ul>
        </li>
        </ul>        
    </div>
    
    
    );
}    

export default QRG

/*<div>
            <p>
                <button type="button" onClick={zoomin()}>Zoom UP </button>
                <button type="button" onClick={zoomout()}> Zoom Out</button>
            </p>
            <img src={image1} />*/
