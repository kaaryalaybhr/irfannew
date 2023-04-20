import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Header from "../../Header";
import searchbar from "../../images/search_black_24dp 1.png";
import { Link } from "react-router-dom";
import airplane from "../../images/employee attendence.png";
import off from "../../images/attendence.png";
import airplane1 from "../../images/202.png";
import off1 from "../../images/team attendance.png";
import './Attendance.css';
import b from '../../images/att.png';
import { Dropdown } from "react-bootstrap";




function Attendance() {
    const [opac, setopac] = useState("10");
    const showsearch = () => {
        setopac("0.1");
      };
      const showicon = (e) => {
        if (data) {
          setdata(false);
        } else {
          setdata(true);
          setopac("10");
        }
      };
      const [data, setdata] = useState(true);
      const [data5, setdata5] = useState("All Work Schedules");
      const [data01, setdata01] = useState("All Recordes");
      const [data02, setdata02] = useState("All Locations");
      const [data03, setdata03] = useState("All Status");

    return (
      <div style={{ boxShadow: "none" }}>
        <Header Attendance="true" />
        <Container>
          <div
            onClick={showsearch}
            className="Atten1"
            style={{ width: "90%", marginLeft: "-12%", marginTop:"4rem" }}
          >
            <div className="Atten" style={{ display: "flex", width: "100%" }}>
              <img
                src={searchbar}
                className="Atten2"
                style={{ opacity: opac, position: "relative", marginTop: "0%" }}
              />
  
              <input
                type="search"
                placeholder="Search"
                style={{ width: "100%", height: "46px", paddingLeft: "38px" }}
                className="Atten3"
                onClick={showicon}
              />
              <div className="bog" style={{marginLeft:"2rem"}}>
              <Link to="#">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={off}  className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                 to="/Attendance2"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-2rem"}}>
                  <img src={off1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-0.5rem"}}/>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Attendance12"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Attendance14"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-1.5rem"}} />
                </div>
              </Link>
            </div>
            <div>
              <img src={b} className="Atten6"/>                  
            </div>
            </div>   
          </div>
          
          
          <div        
          style={{
            display: "flex",
            flexDirection: "row",
            width: "100%",
            left: "-4%",
            overflow:"hidden"
          }}
          className="RGG"
        >
          <div
            className="rec-drop"
            style={{ marginLeft: "3%", position: "relative", marginTop:"3rem" }}
          >
            <Dropdown style={{ marginTop: "2%", height:"12rem", zIndex:10 }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "2.2%",
                  fontSize: "16px",
                  width: "19rem",
                  
                }}
              >
                {data5}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "17.5rem", zIndex:500,}}>
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata5("Mon-Fri, Duration 40 hours/week")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      Mon-Fri, Duration 40 hours/week
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata5("Mon-Fri, Duration 45 hours/week")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      Mon-Fri, Duration 45 hours/week
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata5("New Schedule")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      New Schedule
                    </h6>
                  </div>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          <div
            className="rec-drop"
            style={{
              marginLeft: "1%",
              left:"1.7%",
              position: "relative",
              marginTop: "4%",
            }}
          >
            <Dropdown style={{ marginTop: "2%" }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "4.2%",
                  fontSize: "16px",
                  width: "8rem",
                }}
              >
                {data03}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "6.5rem", zIndex:5 }}>
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div style={{ display: "flex" }}>
                      <h6
                        style={{ marginLeft: "5%", marginTop: "5%" }}
                        onClick={() => setdata03("Onboarding")}
                      >
                        Onboarding
                      </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata03("Leave")}
                  >
                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>Leave</h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata03("Active")}
                  >
                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                      Active
                    </h6>
                  </div>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          <div
            className="rec-drop"
            style={{ position: "relative", left: "4%",marginTop:"3rem" }}
          >
            <Dropdown style={{ marginTop: "2%" }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "3.8%",
                  fontSize: "16px",
                  width: "12rem",
                }}
              >
                {data02}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "10.5rem", zIndex:5 }}>
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata02("Account Team")}
                  >
                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                      Account Team
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
                  {" "}
                  <div style={{ display: "flex" }}>
                    <h6
                      style={{ marginLeft: "5%", marginTop: "5%" }}
                      onClick={() => setdata02("Designer")}
                    >
                      Designer
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata02("Developer")}
                  >
                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                      Developer
                    </h6>
                  </div>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          <div
            className="rec-drop"
            style={{ position: "relative", left: "7%",marginTop:"3rem" }}
          >
            <Dropdown style={{ marginTop: "2%" }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "3.8%",
                  fontSize: "16px",
                  width: "12rem",
                }}
              >
                {data01}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "10.5rem", zIndex:100 , }}>
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div
                    style={{ display: "flex", }}
                    onClick={() => setdata01("Account Team")}
                  >
                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                      Account Team
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
                  {" "}
                  <div style={{ display: "flex", }}>
                    <h6
                      style={{ marginLeft: "5%", marginTop: "5%" }}
                      onClick={() => setdata01("Designer")}
                    >
                      Designer
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata01("Developer")}
                  >
                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                      Developer
                    </h6>
                  </div>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          </div>
          
          </Container>
          <div className="Emp1" style={{marginTop:"-12rem"}}>
          <div className="Emp2">
            <div
              className="attend"
              style={{
                display: "flex",
                marginLeft:"-3%",
                flexDirection: "row",
                justifyContent: "space-around",
                
              }}
            >
              <div className="checklist_head_1" style={{ width: "30%", marginLeft:"4.5rem", }}>
                <p style={{marginTop:"1rem"}}>Date</p>
              </div>
              <div className="checklist_head_1" style={{ width: "28%", }}>
                <p style={{marginTop:"1rem"}}>Clock In</p>
              </div>
              <div className="checklist_head_1" style={{ width: "30%",  }}>
                <p style={{marginTop:"1rem"}}>Clock Out</p>
              </div>
              <div className="checklist_head_1" style={{ width: "42%", }}>
                <p style={{marginTop:"1rem"}}>Work Schedule</p>
              </div>
              <div className="checklist_head_1" style={{ width: "37%" }}>
                <p style={{marginTop:"1rem"}}>Logged Time</p>
              </div>
              <div className="checklist_head_1" style={{ width: "30%" }}>
                <p style={{marginTop:"1rem"}}>Paid Time</p>
              </div>
              <div className="checklist_head_1" style={{ width: "25%" }}>
                <p style={{marginTop:"1rem"}}>Deficit</p>
              </div>
              <div className="checklist_head_1"style={{ width: "35%" }}>
                <p style={{marginTop:"1rem"}}>Over Time</p>
              </div>
              <div className="checklist_head_1" style={{ width: "25%", marginRight:"1.8rem" }}>
                <p style={{marginTop:"1rem"}}>Status</p>
              </div>
            </div>
            <div className="checklist_head_2">
              
            <div
                className="checklist_head_3"
                style={{ display: "flex", flexDirection: "row" }}
              >
                <div className="ASs">
                <Link
                    to="/Employee5"
                    style={{
                      textDecoration: "none",
                      listStyle: "none",
                      color: "#1A3353",
                    }}
                  >
                    <span style={{marginLeft:"-2rem"}}> 22 Apr 2022 (Fri) </span>
                    </Link>
                  </div>         
                    <div className="ASs">
                    <span style={{marginLeft:"-0.7rem"}}> 15:07 (GMT+7) </span>
                  </div>                 
                    <div className="ASs">
                    <span style={{marginLeft:"0rem"}}> 18:07 (GMT+7) </span>
                  </div>          
                    <div className="ASs">
                    <span style={{marginLeft:"3.7rem"}}>8h</span>
                  </div>                  
                    <div className="ASs">
                    <span style={{marginLeft:"8rem"}}> 1m </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"6rem"}}> 1m </span>
                  </div>
                  <div className="ASs">
                    <span style={{marginLeft:"4.5rem"}}> 30m </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"5rem"}}> 3h </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"5rem"}}> Pending </span>
                  </div>
              </div>
              <hr style={{width:"97%", marginLeft:"1rem"}}/>
              <div
                className="checklist_head_3"
                style={{ display: "flex", flexDirection: "row" }}
              >
                <div className="ASs">
                <Link
                    to="/Employee5"
                    style={{
                      textDecoration: "none",
                      listStyle: "none",
                      color: "#1A3353",
                    }}
                  >
                    <span style={{marginLeft:"-2rem"}}> 22 Apr 2022 (Fri) </span>
                    </Link>
                  </div>         
                    <div className="ASs">
                    <span style={{marginLeft:"-0.7rem"}}> 15:07 (GMT+7) </span>
                  </div>                 
                    <div className="ASs">
                    <span style={{marginLeft:"0rem"}}> 18:07 (GMT+7) </span>
                  </div>          
                    <div className="ASs">
                    <span style={{marginLeft:"3.7rem"}}>8h</span>
                  </div>                  
                    <div className="ASs">
                    <span style={{marginLeft:"8rem"}}> 1m </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"6rem"}}> 1m </span>
                  </div>
                  <div className="ASs">
                    <span style={{marginLeft:"4.5rem"}}> 30m </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"5rem"}}> 3h </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"5rem"}}> Pending </span>
                  </div>
              </div>
              <hr style={{width:"97%", marginLeft:"1rem"}}/>
              <div
                className="checklist_head_3"
                style={{ display: "flex", flexDirection: "row" }}
              >
                <div className="ASs">
                <Link
                    to="/Employee5"
                    style={{
                      textDecoration: "none",
                      listStyle: "none",
                      color: "#1A3353",
                    }}
                  >
                    <span style={{marginLeft:"-2rem"}}> 22 Apr 2022 (Fri) </span>
                    </Link>
                  </div>         
                    <div className="ASs">
                    <span style={{marginLeft:"-0.7rem"}}> 15:07 (GMT+7) </span>
                  </div>                 
                    <div className="ASs">
                    <span style={{marginLeft:"0rem"}}> 18:07 (GMT+7) </span>
                  </div>          
                    <div className="ASs">
                    <span style={{marginLeft:"3.7rem"}}>8h</span>
                  </div>                  
                    <div className="ASs">
                    <span style={{marginLeft:"8rem"}}> 1m </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"6rem"}}> 1m </span>
                  </div>
                  <div className="ASs">
                    <span style={{marginLeft:"4.5rem"}}> 30m </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"5rem"}}> 3h </span>
                  </div>
                  <div className="ASs">
                  <span style={{marginLeft:"5rem"}}> Pending </span>
                  </div>
              </div>
              <hr style={{width:"97%", marginLeft:"1rem"}}/>
              

              </div>
              </div>
              </div>
              
          
    </div>
  );
}

export default Attendance;