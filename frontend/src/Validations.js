import React,{useState,useEffect} from 'react'
import {Row,Col} from 'react-bootstrap'
import Container from 'react-bootstrap/Container';
import logo from './images/logo 1.png'
import otpimg from "./images/Enter OTP-pana (1) 1.png";
import OtpInput from "otp-input-react";
import './Validation.css'
import Button from 'react-bootstrap/Button';
import {Link} from 'react-router-dom'
function Validations() {
    
     const [otp, setOtp] = useState();
     const [otperror,setopterror] = useState("Please Enter valid otp");
     const [moveto,setmoveto]=useState(false);

     const handleChange = () => {

      console.log(otp);

      if(!otp){
           setopterror("")
      }
      else
      {
        const regex = /^([0-9]{6})$/
        if(!regex.test(otp)){
          setopterror("please Enter valid otp");
          setmoveto(false);   
          }          
            else
             {
              setopterror("");
              setmoveto(true);
             }
      }
              
     }
     useEffect(handleChange,[otp])
     const preventDefault = (event) => event.preventDefault();
     
     const handleSave = ()=>{
      const myData = JSON.parse(localStorage.getItem('logina'))
      myData.otp = otp;
      localStorage.setItem('full', JSON.stringify(myData));
      const res = fetch("http://localhost:8080/api/v1/login", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(myData)
      })
      window.location.href=("/Emailsuc");
    }
    
  return (
    <Container>
      <Row>
        <Col className="text-end">
          <img src={logo} className="img-fluid otp-logo" />
        </Col>
      </Row>
      <Row className="otp">
        <Col className="text-center">
          <img src={otpimg} className="img-fluid" />
        </Col>
      </Row>
      <Row>
        <Col style={{ textAlign: "center", top: "25px" }}>
          <h1 className="ot">
            <span style={{ fontFamily: "Inter" }}>OTP</span> Verification
          </h1>
          <h6>
            Enter your verification Code at{" "}
            <span style={{ color: "#E0791B" }}>Email ID</span>
          </h6>
          <p className="ver-code">Verification Code</p>
          <OtpInput id="otp-form"
            value={otp}
            onChange={(otp) => {
              console.info(otp);
              setOtp(otp);
            }}
            className="otp-dash"
            numInputs={3}
            OTPLength={6}
            isInputNum
          />
          <p>{otperror}</p>
          {moveto ? (
            <Link to="#">
              <button className="sub" onClick={handleSave}>Submit</button>
            </Link>
          ) : (
            <Link onClick={() => alert("Please Enter valid otp")}>
              <button className="sub" type="submit">Submit</button>
            </Link>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default Validations