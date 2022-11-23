import React from "react";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import { Link } from "react-router-dom";
import Nav from "react-bootstrap/Nav";
import logo from "./images/logo 6.png";
import NavbarCollapse from "react-bootstrap/esm/NavbarCollapse.js";
import group from "./images/Group 148.png";
import vector from "./images/Vector-1.png";
import profile from "./images/Group 147.png";
import './Header.css'
import {useState} from 'react';


function Header() {
  const [isActive, setIsActive] = useState(false);
  const [aaaa, setAaaa] = useState();
  const [bbb, setBbb] = useState();
  const [ccc, setCcc] = useState();
  const [aws, setAws] = useState();
  const [gcp, setGcp] = useState();
  const [sss, setSss] = useState();
  const [aas, setAas] = useState();

  const handleClick = () => {
    setIsActive(current => !current);
  };
  const click = () => {
    setAaaa(current => !current);
  };
  const click1 = () => {
    setBbb(current => !current);
  };
  const click2 = () => {
    setCcc(current => !current);
  };
  const click3 = () => {
    setAws(current => !current);
  };
  const click4 = () => {
    setGcp(current => !current);
  };
  const click5 = () => {
    setSss(current => !current);

  };
  const click6 = () => {
    setAas(current => !current);
  };

  return (
    <div>
      <Navbar
        collapseOnSelect
        expand="lg"
        style={{ backgroundColor: "#003466" }}
        variant="dark"
        className="rec-bar"
      >
        <Container fluid>
          <Navbar.Brand href="#home">
            <Link to="/Dashboard">
            <img
              src={logo}
              className="img-fluid rec-logo"
              style={{ height: "55px" }}
            />
            </Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="mx-auto s-2 justify-content-center">
              <Link to="/Dashboard" className="s-1">
                <div style={{
          backgroundColor: isActive ? '#003666' : '',
          color: isActive ? '#E0791B' : '',
        }}
        onClick={handleClick}>
                DashBoard
                </div>
              </Link>
              <Link to="/Recrutiment" className="s-1">
              <div style={{
          backgroundColor: aas ? '#003666' : '',
          color: aas ? '#E0791B' : '',
        }}
        onClick={click}>
                Recruitment
                </div>
              </Link>
              <Link to="/Employee1" className="s-1">
              <div style={{
          backgroundColor: aaaa ? '#003666' : '',
          color: aaaa ? '#E0791B' : '',
        }}
        onClick={click1}>
                Employees
                </div>
              </Link>
              <a href="#pricing" className="s-1">
              <div style={{
          backgroundColor: bbb ? '#003666' : '',
          color: bbb ? '#E0791B' : '',
        }}
        onClick={click2}>
                Checklist
                </div>
              </a>
              <Link to="/Mytimeoff" className="s-1">
              <div style={{
          backgroundColor: ccc ? '#003666' : '',
          color: ccc ? '#E0791B' : '',
        }}
        onClick={click3}>
                Timeoff
                </div>
              </Link>
              <a href="#pricing" className="s-1">
              <div style={{
          backgroundColor: aws ? '#003666' : '',
          color: aws ? '#E0791B' : '',
        }}
        onClick={click4}>
                Attendance
                </div>
              </a>{" "}
              <a href="#pricing" className="s-1">
              <div style={{
          backgroundColor: gcp ? '#003666' : '',
          color: gcp ? '#E0791B' : '',
        }}
        onClick={click5}>
                Payroll
                </div>
              </a>
              <a href="#pricing" className="s-1">
              <div style={{
          backgroundColor: sss ? '#003666' : '',
          color: sss ? '#E0791B' : '',
        }}
        onClick={click6}>
                More
                </div>
              </a>
            </Nav>
            <NavbarCollapse className="justify-content-start h-1">
              <a href="#deets">
                <div className="rec-icons">
                  <img src={group} className="chat" />
                </div>
              </a>
              <a href="#deets" style={{ marginLeft: "13%" }}>
                <div className="rec-icons">
                  <img src={vector} className="chat" />
                </div>
              </a>
              <a href="#deets" style={{ marginLeft: "13%" }}>
                <Link to="#">
                  <img src={profile} className="chat1" />
                </Link>
              </a>
            </NavbarCollapse>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}

export default Header;

/*
  
 <Navbar
        collapseOnSelect
        expand="lg"
        style={{ backgroundColor: "#003466" }}
        variant="dark"
       
      >
        <Container fluid>
          <Navbar.Brand href="#home">
            <img
              src={logo}
             
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="mx-auto s-2 justify-content-center">
              <a href="#features" className="s-1">
                Features
              </a>
              <a href="#pricing" className="s-1">
                Pricing
              </a>
              <a href="#pricing" className="s-1">
                Pricing
              </a>
              <a href="#pricing" className="s-1">
                Pricing
              </Link>
              <Link href="#pricing" className="s-1">
                Pricing
              </Link>
              <Link href="#pricing" className="s-1">
                Pricing
              </Link>{" "}
              <Link href="#pricing" className="s-1">
                Pricing
              </Link>
              <Link href="#pricing" className="s-1">
                Pricing
              </Link>
              <Link href="#pricing" className="s-1">
                Pricing
              </Link>
            </Nav>
          
              <Link href="#deets" className="h-1">
                More deets
              </Link>
              <Link eventKey={2} href="#memes">
                Dank memes
              </Link>
          
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Dashboard />
 <header>
      <div className="container-1 container-nav">
        <div className='brand'>
          <h1>Kaaryalay</h1>
        </div>
        <div className="s-1">
          <nav>
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Home</a>
              </li>
            </ul>
          </nav>
        </div>
        <div>
          <div className="icons-nav">
            <nav>
              <ul>
                <li>
                  <a href="#">something</a>
                </li>
                <li>
                  <a href="#">something</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
 <Navbar collapseOnSelect expand="lg"  style={{backgroundColor:'#003466',height:'100%'}} variant="dark">
      <Container fluid>
        <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav" >
          <Nav className="md-auto s-2">
            <Link href="#features" className="s-1">
              Features
            </Link>
            <Link href="#pricing" className="s-1">
              Pricing
            </Link>
            <Link href="#pricing" className="s-1">
              Pricing
            </Link>
            <Link href="#pricing" className="s-1">
              Pricing
            </Link>
            <Link href="#pricing" className="s-1">
              Pricing
            </Link>
            <Link href="#pricing" className="s-1">
              Pricing
            </Link>{" "}
            <Link href="#pricing" className="s-1">
              Pricing
            </Link>
            <Link href="#pricing" className="s-1">
              Pricing
            </Link>
            <Link href="#pricing" className="s-1">
              Pricing
            </Link>
          </Nav>
          <Navbar.Collapse className="justify-content-end s-3">
            <Nav.Link href="#deets" className="h-1">More deets</Nav.Link>
            <Nav.Link eventKey={2} href="#memes" >
              Dank memes
            </Nav.Link>
          </Navbar.Collapse>
        </Navbar.Collapse>
      </Container>
    </Navbar>
     */
