import React, {useState, useRef } from 'react';
import Header from '../Header';
import "./profile.css";
import m from "../images/P4.png";
import m1 from "../images/P5.png";
import m2 from "../images/P3.png";
import hidden from "../images/hidden 1.png";
import visible from "../images/view (1).png";
import { Col, Container, Row, } from 'react-bootstrap';
import {Link} from 'react-router-dom'


export default function Profile2() {
    const [passwordShown, setPasswordShown] = useState(false);

    const togglePasswordVisiblity = () => {
        setPasswordShown(passwordShown ? false : true);
      };
      const togglePasswordVisiblitya = () => {
        setPasswordShown(passwordShown ? false : true);
      };
      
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
                                <Link to="#">
                                    <button className='profile3' style={{width:"auto", background:"#003666", color:"white", paddingRight:"0.5rem"}}><img src={m1} className="profile4" style={{marginLeft:"1rem", width:"40px"}} />Change Password</button>
                                </Link>
                                <Link to="/profile3">
                                    <button className='profile3'><img src={m2} className="profile4" style={{marginLeft:"0.7rem", width:"30px"}}/>Information</button>
                                </Link>
                            </div>
                        </div>
                        <div className='profile5' style={{marginTop:"3rem"}}>
                            <div>
                                <label className='profile15'> Old Password </label>
                                <div>
                                    <input type={passwordShown ? "text" : "password"} className="profile14"/>
                                    <i onClick={togglePasswordVisiblity} className="profile16">
                                        {passwordShown ? (<img src={visible} alt="asa" />) : (<img src={hidden}  alt="asa"/>)}
                                    </i>
                                </div>
                            </div>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div>
                                    <label className='profile15'> New Password </label>
                                    <div>
                                        <input type={passwordShown ? "text" : "password"} className="profile14"/>
                                        <i onClick={togglePasswordVisiblity} className="profile16">
                                            {passwordShown ? (<img src={visible} alt="asa" />) : (<img src={hidden}  alt="asa"/>)}
                                        </i>
                                    </div>
                                </div>
                                <div>
                                    <label className='profile15'> Retype New Password </label>
                                    <div>
                                        <input type={passwordShown ? "text" : "password"} className="profile14"/>
                                        <i onClick={togglePasswordVisiblity} className="profile16">
                                            {passwordShown ? (<img src={visible} alt="asa" />) : (<img src={hidden}  alt="asa"/>)}
                                        </i>
                                    </div>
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