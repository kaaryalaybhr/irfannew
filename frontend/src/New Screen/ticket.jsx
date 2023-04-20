import React, { useState, useRef } from "react";
import "./ticket.css";

function Ticket() {
   
    return (

    <div className="ticket">
        <div>
            <p className="ticket1">Support tracker</p>
            <p className="ticket2">Last 7 Days</p>
        </div>
        <div>
            <p className="ticket3">163 <br/> <span className="sxa" style={{top:"-1rem"}}>Tickets</span></p>
        </div>
        <div class="circle-box" style={{marginLeft:"2rem",marginTop:"-2rem"}}>
            <p className="ticket4">Completed Ticket <br /> <span className="sxa" style={{left:"2.8rem"}}>83%</span></p>
            <div class="circle015"></div>
        </div>
        <div style={{display:"flex", flexDirection:"row"}}>
            <div>   
                <p className="ticket5"> 29 <br/> <span className="sxa" style={{left:"-2rem", fontSize:"15px"}}>New Tickets</span></p>
            </div>
            <div>   
                <p className="ticket5"> 63 <br/> <span className="sxa" style={{left:"-2rem", fontSize:"15px"}}>Open Tickets</span></p>
            </div>
            <div>   
                <p className="ticket5"> 1D <br/> <span className="sxa" style={{left:"-2rem", fontSize:"15px"}}>Response Time</span></p>
            </div>
        </div>
    </div>
    );
}

export default Ticket;
