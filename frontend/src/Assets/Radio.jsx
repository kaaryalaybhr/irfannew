import React, {useState} from "react";
import ellipse49 from '../images/Ellipse 49.png';
import ellipse50 from '../images/Ellipse 50.png';
function Radio(){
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
        <div>
            <img
                  src={image2}
                  name="1"
                  onClick={(e) => changes1(e.target.name)}
                />
        </div>
    );
}
export default Radio;