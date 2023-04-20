import React, {useState, useRef } from 'react';
import Header from '../Header';
import "./profile.css";
import m from "../images/P1.png";
import m1 from "../images/P2.png";
import m2 from "../images/P3.png";
import m3 from "../images/Rectangle 39.png";
import { Col, Container, Row, } from 'react-bootstrap';
import {Link} from 'react-router-dom'


export default function Profile1() {

    const [selectedFile, setSelectedFile] = useState(null);


    const handleFileInputChange = (event) => {
        setSelectedFile(event.target.files[0]);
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
                                <button className='profile2'><img src={m} className="profile4" />General</button>
                                <Link to="/profile2">
                                    <button className='profile3' style={{width:"auto"}}><img src={m1} className="profile4" style={{marginLeft:"1rem", width:"40px"}} />Change Password</button>
                                </Link>
                                <Link to="/profile3">
                                    <button className='profile3'><img src={m2} className="profile4" style={{marginLeft:"0.7rem", width:"30px"}}/>Information</button>
                                </Link>
                            </div>
                        </div>
                        <div className='profile5'>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <img src={m3} alt="" className='profile16' />
                                <div style={{display:"flex", flexDirection:"row"}}>
                                    <div style={{width:"14rem", height:"5rem"}}>
                                        <label htmlFor="file-input" className="profile7">Upload</label>
                                        <input type="file" id="file-input" style={{display:"none"}} onChange={handleFileInputChange}  />
                                        {selectedFile && <img src={URL.createObjectURL(selectedFile)} alt="Preview" className='profile6' />}
                                    </div>
                                    <div>
                                        <button className="profile8"> Reset </button>
                                    </div>
                                </div>
                            </div>
                            <p className='profile9'>Allowed JPG, GIF or PNG. Max size of 800 KB </p>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                    <div>
                                        <p className='profile10'>Username</p>
                                    </div>
                                    <div style={{marginTop:"-1rem"}}>
                                        <input type="text" className='profile11'/>
                                    </div>
                                </div>
                                <div style={{display:"flex", flexDirection:"column", marginLeft:"1rem"}}>
                                    <div>
                                        <p className='profile10'>Name</p>
                                    </div>
                                    <div style={{marginTop:"-1rem"}}>
                                        <input type="text" className='profile11'/>
                                    </div>
                                </div>
                            </div>
                            <div style={{display:"flex", flexDirection:"row", marginTop:"1rem"}}>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                    <div>
                                        <p className='profile10'>Email ID</p>
                                    </div>
                                    <div style={{marginTop:"-1rem"}}>
                                        <input type="text" className='profile11'/>
                                    </div>
                                </div>
                                <div style={{display:"flex", flexDirection:"column", marginLeft:"1rem"}}>
                                    <div>
                                        <p className='profile10'>Company</p>
                                    </div>
                                    <div style={{marginTop:"-1rem"}}>
                                        <input type="text" className='profile11'/>
                                    </div>
                                </div>
                            </div>
                            <div style={{display:"flex", flexDirection:"column" , marginTop:"1rem"}}>
                                <div className='profile12'>
                                    <p>Your email is not confirmed. Please check your inbox.</p>
                                </div>
                                <div className='profile12' style={{marginTop:"1rem"}}>
                                    <p>Resend Confirmation</p>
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