import React from "react";
import "./Style.css";
import circle1 from "./images/1202.png"
import check from './images/Mask_checklist.png'
import check1 from './images/check.png'
import circle from './images/1202.png'
import { useState } from "react";


function Box(){
    const [checked1,setcheckded1]  = useState(false);
    const click = () => {
        {
            checked1 ? setcheckded1(false) : setcheckded1(true);
        }
}
    return(
        <div>
            <div
                className="checklist_pic_1"
                style={{ marginLeft: "3%",}}
                onClick={click}>
                    {checked1 ? (<>{" "}
                        <img
                            src={circle1}
                            style={{ width: "22px", height: "22px" }}/>
                        <img
                            src={check}
                            style={{
                            marginLeft: "-1.1rem",
                            marginTop: "-0.25rem",
                            height: "12px",
                            width: "12px",}}/>
                        <div style={{ marginLeft: "2.35rem" }}></div>
                      </>
                    ) : (
                      <>
                        {" "}
                        <img
                          src={circle}
                          style={{ width: "22px", height: "22px" }}/>
                        <div style={{ marginLeft: "2.35rem" }}></div>
                      </>
                    )}
                  </div>
        </div>
    );
}




export default Box;