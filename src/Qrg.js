import React from "react"
import image1 from "./images/image.png"
import image2 from "./images/image.png"
import image3 from "./images/image.png"
import image4 from "./images/image.png"
import image5 from "./images/image.png"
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
                <a href="#"><img src={image1} /><span style={{FontFamily:"gorditas"}}>BEYONG HUMAN RESOURCE</span></a>
                
        <ul>
            <li> 

            <a href="#"><img src={image2 } /><span> SUMIT <br />Director <br /> Management</span></a>
        <ul>
                <li>
                <a href="#"><img src={image3 } /><span> MRIDUL <br /> UI/UX <br /> Designer</span></a>
                <ul>
                
                <li>
                <a href="#"><img src={image3 } /><span> </span></a>
                </li>
                <li>
                <a href="#"><img src={image4 } /><span> </span></a>
                </li>
        </ul>
                </li>
                <li>
                <a href="#"><img src={image4 } /><span> PRIYA <br /> HR <br /> Beyond HUMAN RESOURCE</span></a>
                <ul>
                <li>
                <a href="#"><img src={image3 } /><span> </span></a>
                </li>
                <li>
                <a href="#"><img src={image4 } /><span></span></a>
                </li>
        </ul>
                </li>
        </ul>
        </li>
                    <li>
                        <a href="#"><img src={image5 } /><span> MUSKAN <br />Director <br /> Management</span></a>
        <ul>
                    <li>
                        <a href="#"><img src={image6 } /><span> Great Grand Child</span></a>
                        <ul>
                <li>
                <a href="#"><img src={image3 } /><span> </span></a>
                </li>
                <li>
                <a href="#"><img src={image4 } /><span></span></a>
                </li>
        </ul>
                    </li>
                    <li>
                        <a href="#"><img src={image7 } /><span> Great Grand Child</span></a>
                        <ul>
                <li>
                <a href="#"><img src={image3 } /><span> </span></a>
                </li>
                <li>
                <a href="#"><img src={image4 } /><span></span></a>
                </li>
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
