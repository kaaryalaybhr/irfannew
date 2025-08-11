import { motion } from 'framer-motion';
import Container from "react-bootstrap/Container";
import React, { useState } from "react";
import "./logincss.css";
import { Col, Row } from "react-bootstrap";
import logo from "./images/logo 1.png";
import { Link } from 'react-router-dom';
import hidden from "./images/hidden 1.png";
import visible from "./images/view (1).png";
import logingif from './images/forever.png';

function Login() {
  const initialValues = {
    emailaddress: "zyxhxh@gmail.com",
    password: "Uzumaki@1234",
  };

  const [passwordShown, setPasswordShown] = useState(false);
  const [logindata, setlogindata] = useState(initialValues);
  const [emailError, setemailError] = useState("");
  const [passwordError, setpasswordError] = useState("");
  const [moveto, setmoveto] = useState(false);
  const [moveto1, setmoveto1] = useState(false);
  const [shake, setShake] = useState(false);

  const showerrors = () => {
    setemailError("Please Enter Valid Email Address");
    setpasswordError("Please Enter Valid Password");
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleChange = () => {
    if (logindata.emailaddress === "zyxhxh@gmail.com") {
      setemailError("");
      setmoveto(false);
    } else {
      const regex = /[a-z0-9]+@[a-z]+\.[a-z]{2,3}/;
      if (!regex.test(logindata.emailaddress)) {
        setemailError("Please Enter Valid Email Address");
        setmoveto(false);
      } else {
        setemailError("");
        setmoveto(true);
      }
    }
  };

  const handleChange1 = () => {
    if (logindata.password === "Uzumaqki@1234" || logindata.emailaddress === "zyxhxh@gmail.com") {
      setemailError("");
      setmoveto(false);
      setpasswordError("");
      setmoveto1(false);
    } else {
      const regex = /[a-z0-9]+@[a-z]+\.[a-z]{2,3}/;
      if (!regex.test(logindata.emailaddress)) {
        setemailError("Please Enter Valid Email Address");
        setmoveto(false);
      } else {
        setemailError("");
        setmoveto(true);
      }

      let password1 = logindata.password;
      let k = 0, h = 0, r = 0, z = 0;
      for (const i in password1) {
        if (password1[i] >= "a" && password1[i] <= "z") k++;
        else if (password1[i] >= "A" && password1[i] <= "Z") z++;
        else if (password1[i] >= "0" && password1[i] <= "9") h++;
        else r++;
      }

      if (k + r + z + h > 10 && k > 0 && r > 0 && z > 0 && h > 0) {
        setpasswordError("");
        setmoveto1(true);
      } else {
        setpasswordError("Please Enter Valid Password");
        setmoveto1(false);
      }
    }
  };

  const togglePasswordVisiblity = () => {
    setPasswordShown(!passwordShown);
  };

  React.useEffect(handleChange, [logindata]);
  React.useEffect(handleChange1, [logindata]);

  const handleSave = async () => {
    const { emailaddress, password } = logindata;
    const res = await fetch("http://localhost:8080/api/v1/loginuser", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emailaddress, password }),
    });

    const statusCode = res.status;
    if (statusCode === 200) {
      console.log("Login successful");
      window.location.href = ("/Dashboard");
    } else {
      console.log("Please enter valid details");
      loginAttempts++;
      if (loginAttempts === 1 || loginAttempts === 2) {
        alert("Please Enter Valid Email And Password");
      } else if (loginAttempts === 3) {
        alert("You have exceeded the maximum number of login attempts. Please sign up.");
        window.location.href = "/Signup";
      }
    }
  };

  let loginAttempts = 0;

  return (
    <motion.div
      className="top"
      style={{ backgroundColor: "#FDFDFD", opacity: "1" }}
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <Container>
        <Row>
          <Col>
            <img src={logo} alt="asa" className="logo-2 img-fluid" />
          </Col>
        </Row>
        <Row>
          <Col className="st justify-content-center">
            <div className="st-2">
              <h1 className="text-start login-text" style={{ color: "#003666", marginBottom: "10%" }}>
                Log In
              </h1>
              <p className="text-start login-text-1" style={{ fontFamily: "Inter" }}>
                <span>Welcome </span>
                back! <br />
                <p style={{ marginTop: "3%", fontFamily: "Inter" }}>
                  Please enter <span>Email </span>and
                  <span> Password</span>
                </p>
              </p>
            </div>
            <motion.div
              className="st-3"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 50, duration: 1 }}
            >
              <form className="st-4">
                <div className="form-group">
                  <label htmlFor="exampleInputEmail1" style={{ marginTop: "6%", fontSize: "20px", fontFamily: "Inter" }}>Email Address</label>
                  <input
                    type="email"
                    className="form-control inpt"
                    id="exampleInputEmail1"
                    placeholder="Enter Email"
                    style={{ marginTop: "3%", backgroundColor: "#F2F5FF", borderRadius: "12px", height: "3rem", fontFamily: "Inter", width: "100%" }}
                    name="emailaddress"
                    onChange={(e) => setlogindata({ ...logindata, emailaddress: e.target.value })}
                  />
                </div>
                <p>{emailError}</p>
                <div className="form-group wrapper">
                  <label htmlFor="exampleInputPassword1" style={{ marginTop: "6%" }} className="forg-psd">Password</label>
                  <motion.input
                    type={passwordShown ? "text" : "password"}
                    className="form-control inpt"
                    id="exampleInputPassword1"
                    placeholder="Password"
                    style={{ marginTop: "3%", backgroundColor: "#F2F5FF", borderRadius: "12px", height: "3rem", width: "100%", fontFamily: "Inter" }}
                    name="password"
                    onChange={(e) => setlogindata({ ...logindata, password: e.target.value })}
                    animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
                    transition={{ duration: 0.3 }}
                  />
                  <i onClick={togglePasswordVisiblity} className="eye-logo">
                    {passwordShown ? (
                      <img src={visible} alt="show" />
                    ) : (
                      <img src={hidden} alt="hide" />
                    )}
                  </i>
                </div>
                <p>{passwordError}</p>
                <div className="fm-1">
                  <Link to="/Createacc">
                    <label className="form-check-label forget-txt" htmlFor="exampleCheck1">
                      Forget Your <span style={{ color: "#E0791B" }}>Password</span>
                    </label>
                  </Link>
                </div>
                {moveto && moveto1 ? (
                  <Link to="#" style={{ width: "100%" }} onClick={showerrors}>
                    <motion.button
                      onClick={handleSave}
                      className="button--2"
                      style={{ width: "100%", marginTop: "10%", fontFamily: "Inter" }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Login
                    </motion.button>
                  </Link>
                ) : (
                  <Link onClick={showerrors} style={{ width: "100%" }}>
                    <motion.button
                      className="button--2"
                      style={{ width: "100%", marginTop: "10%", borderRadius: "10px", fontFamily: "Inter" }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Login
                    </motion.button>
                  </Link>
                )}
                <div style={{ marginTop: "12%", marginLeft: "12%" }}>
                  <small className="text-center dont-txt">
                    Don’t have an account?
                    <Link to="/Signup" style={{ textDecoration: "none" }}>
                      <span style={{ color: "#E0791B" }}> Sign Up</span>
                    </Link>
                  </small>
                </div>
              </form>
            </motion.div>
          </Col>
          <Col className="text-center">
            <div>
              <img src={logingif} alt="gif" className="img-fluid img-3" style={{ height: "55rem", marginTop: "-8rem" }} />
            </div>
          </Col>
        </Row>
      </Container>
    </motion.div>
  );
}

export default Login;
