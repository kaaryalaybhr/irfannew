import React from "react";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import { Link,NavLink } from "react-router-dom";
import Nav from "react-bootstrap/Nav";
import logo from "./images/logo 6.png";
import NavbarCollapse from "react-bootstrap/esm/NavbarCollapse.js";
import group from "./images/Group 148.png";
import vector from "./images/Vector-1.png";
import profile from "./images/Group 147.png";
import './Header.css'


function Header({ dashboard, checkList, Recruitment,Employee, Timeoff, Attendance, News, Documents, More, Payroll, Reports, Settings, Performance }) {
  const color = dashboard == "true" ? "#E0791B" : "#fffff";
  const color1 = checkList == "true" ? "#E0791B" : "#fffff";
  const color2 = Recruitment == "true" ? "#E0791B" : "#fffff";
  const color3 = Employee == "true" ? "#E0791B" : "#fffff";
  const color4 = Timeoff == "true" ? "#E0791B" : "#fffff";
  const color5 = Attendance == "true" ? "#E0791B" : "#fffff";
  const color6 = News == "true" ? "#E0791B" : "#fffff";
  const color7 = Documents == "true" ? "#E0791B" : "#fffff";
  const color8 = Payroll == "true" ? "#E0791B" : "#fffff";
  const color10 = Reports == "true" ? "#E0791B" : "#fffff";
  const color11 = Settings == "true" ? "#E0791B" : "#fffff";
  const color12 = Performance == "true" ? "#E0791B" : "#fffff";
  const color13 = More == "true" ? "#E0791B" : "#fffff";

  console.log(color);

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
              
              <Link
                to="/Recrutiment"
                className="s-1"
                activeClassName="active-link"
                style={{ color: color2 }}
              >
                Recruitment
              </Link>
              <Link
                to="/Employee1"
                className="s-1"
                activeClassName="active-link"
                style={{ color: color3 }}
              >
                Employees
              </Link>
              <Link
                to="/CheckList1"
                style={{color: color1}}
                className="s-1"
                activeClassName="active-link"
              >
                Checklist
              </Link>
              <Link
                to="/Mytimeoff"
                className="s-1"
                activeClassName="active-link"
                style={{ color: color4 }}
              >
                Timeoff
              </Link>
              <Link to="/performance" className="s-1" style={{ color: color12}}>
                Performance
              </Link>
              <Link
                to="/Attendance"
                className="s-1"
                activeClassName="active-link"
                style={{ color: color5 }}
              >
                Attendance
              </Link>{" "}
              <Link to="/Payroll" className="s-1" style={{ color: color8}}>
                Payroll
              </Link>
              <div className="dropdown">
                    <div
                      className="mysetting__button shadow-none"
                      style={{
                        border: "none",
                        boxShadow: "none",
                        display: "flex",
                        flexDirection: "row",
                      }}
                      type="button"
                      id="dropdownMenuButton"
                      data-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      <span className="s-1, dropbtn" style={{marginLeft:"2rem", color: color13 }}>More</span>
                    </div>
                    <div
                      class="dropdown-content "
                      aria-labelledby="dropdownMenuButton"
                      style={{zIndex:5}}
                      >
                      <Link to="/News1" class="dropdown-item" style={{color:"black", fontFamily:"gorditas", color: color6, borderRadius:"10px"}}>
                        News
                      </Link>
                      <Link to="/Document" class="dropdown-item" style={{color:"black", fontFamily:"gorditas", color: color7}}>
                        Documents
                      </Link>
                      <Link to="/Report" class="dropdown-item" style={{color:"black", fontFamily:"gorditas", color: color10}}>
                        Reports
                      </Link>
                      <Link to="/Setting" class="dropdown-item" style={{color:"black", fontFamily:"gorditas", color: color11}}>
                        Settings
                      </Link>
                     
                    </div>
                  </div>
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
                <Link to="/profile1">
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