import React from 'react';
import "./ticket.css";
import ax from "../images/Ellipse 58.png";
import { Link } from "react-router-dom";


export default function Gmail1() {
  return (
    <div className='g'>
        <div className='g1'>
            <p style={{fontFamily:"gorditas", color:"#E0791B", marginTop:"0.5rem", fontWeight:700 , fontSize:"20px"}}>New Contact</p>
            <hr  style={{width:"87%", marginLeft:"3rem", marginTop:"-0.5rem"}}/>
            <div style={{display:"flex", flexDirection:"row"}}>
                <div>
                    <img src={ax} alt="" style={{width:"80px", marginLeft:"4rem"}}/>
                </div>
                <div>
                    <p className='g2'>File format: png, jpg, jpeg. Max file size: 2MB.</p>
                </div>
            </div>
            <div style={{display:"flex", flexDirection:"column", marginTop:"-1rem"}}>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div>
                        <p className='g3'>First Name <span style={{color:"red"}}>*</span></p>
                    </div>
                    <div style={{marginLeft:"11.5rem"}}>
                        <p className='g3'>Last Name <span style={{color:"red"}}>*</span></p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row", }}>
                    <div>
                        <input type="text" className='g4' placeholder='First Name' />
                    </div>
                    <div>
                        <input type="text" className='g4' placeholder='Last Name' style={{marginLeft:"6rem"}} />
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row",  marginTop:"-1rem"}}>
                    <div>
                        <p className='g3'>Email Address <span style={{color:"red"}}>*</span></p>
                    </div>
                    <div style={{marginLeft:"9.8rem"}}>
                        <p className='g3'>Phone Number <span style={{color:"red"}}>*</span></p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div>
                        <input type="text" className='g4' placeholder='Email@gamil.com' />
                    </div>
                    <div>
                        <input type="text" className='g4' placeholder='+91 0123456789' style={{marginLeft:"6rem"}} />
                    </div>
                </div>
                    <div >
                        <p className='g3' style={{textAlign:"left",justifyContent:"left", }}>Company</p>
                    </div>
                    <div style={{textAlign:"left",justifyContent:"left"}}>
                        <input type="text" className='g4' placeholder='Company'style={{width:"38rem"}}  />
                    </div>
                    <div >
                        <p className='g3' style={{textAlign:"left",justifyContent:"left"}}>Notes</p>
                    </div>
                    <div style={{textAlign:"left",justifyContent:"left"}}>
                        <textarea name="" id="" cols="80" rows="80" className='g4' style={{width:"38rem", height:"4rem"}} ></textarea>
                    </div>
            </div>
            <div style={{display:"flex", flexDirection:"row", justifyContent:"center", textAlign:"center", marginTop:"1rem"}}>
                <div>
                    <Link to="/gmail">
                        <button className='g5'>Confirm</button>
                    </Link>
                </div>
                <div>
                    <Link to="/gmail">
                        <button className='g5'>Cancel</button>
                    </Link>
                </div>
            </div>
        </div>
    </div>
  )
}
