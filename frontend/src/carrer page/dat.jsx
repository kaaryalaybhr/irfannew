import React from "react";
import "./career.css";
import Boxdata from "./boxdata";

function dat(){
    return(
        <div>
            <div style={{display:"flex", flexDirection:"row"}}>
                <div className="carrer4">
                    <Boxdata />
                </div>
                <div className="carrer4">
                    <Boxdata />
                </div>
                <div className="carrer4">
                    <Boxdata />
                </div>
            </div>
             <div style={{display:"flex", flexDirection:"row"}}>
                <div className="carrer4">
                    <Boxdata />
                </div>
                <div className="carrer4">
                    <Boxdata />
                </div>
                <div className="carrer4">
                    <Boxdata />
                </div>
            </div>
            <div style={{display:"flex", flexDirection:"row"}}>
                <div className="carrer4">
                    <Boxdata />
                </div>
                <div className="carrer4">
                    <Boxdata />
                </div>
                <div className="carrer4">
                    <Boxdata />
                </div>
            </div>
        </div>
    )
}
export default dat;