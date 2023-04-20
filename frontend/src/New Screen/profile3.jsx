import React, {useState, useRef } from 'react';
import Header from '../Header';
import "./profile.css";
import m from "../images/P4.png";
import m1 from "../images/P2.png";
import m2 from "../images/P6.png";
import hidden from "../images/hidden 1.png";
import visible from "../images/view (1).png";
import { Col, Container, Row, } from 'react-bootstrap';
import {Link} from 'react-router-dom'


export default function Profile2() {
    const date = new Date();

    const defaultValue = date.toLocaleDateString("en-CA");

  return (
    <div>
        <Header />
        <Container style={{marginLeft:"-1rem", width:"120%"}}>  
            <Row>
                <Col>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div className='profile'>
                            <div>
                                <Link to="/profile1">
                                    <button className='profile2' style={{background:"none",color:"#003666", border:"none"}}><img src={m} className="profile4" />General</button>
                                </Link>
                                <Link to="/profile2">
                                    <button className='profile3' style={{width:"auto", background:"none", color:"#003666", paddingRight:"0.5rem"}}><img src={m1} className="profile4" style={{marginLeft:"1rem", width:"40px"}} />Change Password</button>
                                </Link>
                                <button className='profile3' style={{width:"auto", background:"#003666", color:"white", paddingRight:"1rem", paddingLeft:"1rem"}}><img src={m2} className="profile4" style={{marginLeft:"0.7rem", width:"30px"}}/>Information</button>
                            </div>
                        </div>
                        <div className='profile5' style={{marginTop:"3rem"}}>
                            <div>
                                <p className='profile10'>Bio</p>
                                <textarea cols="110" row="5" className='profile17'></textarea>
                            </div>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div>
                                    <p className='profile10'>Birth Date</p>
                                    <input id="dateRequired" type="date" name="dateRequired" 
                                    defaultValue={defaultValue} className="profile17" style={{width:"25rem", height:"2rem"}} />
                                </div>
                                <div>
                                    <p className='profile10'>Country</p>
                                    <input className="profile17" style={{width:"25rem", height:"2rem"}} />
                                </div>
                            </div>
                            <div style={{display:"flex", flexDirection:"row" , marginTop:"2rem", marginLeft:"2rem"}}>
                            <div>
                                <button className='profile13'>Save Changes</button>
                            </div>
                            <div style={{marginLeft:"1rem"}}>
                                <button className='profile13'>Cancel</button>
                            </div>
                        </div>  
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>  
    </div>
  )
}