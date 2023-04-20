import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Header from "../../Header";
import searchbar from "../../images/search_black_24dp 1.png";
import { Link } from "react-router-dom";
import airplane from "../../images/employee attendence.png";
import off from "../../images/attendence.png";
import airplane1 from "../../images/202.png";
import off1 from "../../images/team attendance.png";
import settings from "../../images/settings_checklist.png";
import './Attendance2.css';
import q from "../../images/image 25.png"
import { Dropdown } from "react-bootstrap";






function Attendance2() {
    const [opac, setopac] = useState("10");
    const [d, setd] = useState("0");
    const [data5, setdata5] = useState("All Work Schedules");

const [e, sete] = useState("Seconds");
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

    return (
      <div style={{ boxShadow: "none", overflow:"none" }}>
        <Header Attendance="true" />
        <Container>
          <div
            onClick={showsearch}
            className="Atten1"
            style={{ width: "100%", marginLeft: "-5%", marginTop:"1rem" }}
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
              <Link to="/Attendance">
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
                to="#"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-1.5rem"}} />
                </div>
              </Link>
            </div>
            </div>
            </div>
            
            
            
            <div className="timeoff-center">
          <div className="timeoff-center-1" style={{ marginLeft: "-30%", marginTop:"-1rem" }}>
            <Link
              to="/Attendance15"
              style={{
                listStyle: "none",
                textDecoration: "none",
                
              }}
            >
              <div
                className="checklist_head_main"
                style={{
                  backgroundColor: "#EEEEEE",
                  borderRadius: "5px",
                  border: "none",
                  width: "200px",
                  height:"40px",
                  boxShadow: "none",
                }}
              >
                <p
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    marginTop: "0%",
                    paddingTop: "2%",
                    color: "#003666",
                  }}
                >
                  General
                </p>
              </div>
            </Link>

            <Link
              to="/Attendance16"
              style={{
                listStyle: "none",
                textDecoration: "none",
                marginLeft: "5%",
              }}
            >
              <div
                className="checklist_head_main"
                style={{
                  background: "#EEEEEE",
                  color: "#ffffff",
                  borderRadius: "5px",
                  border: "none",
                  width: "200px",
                  height:"40px",
                  boxShadow: "none",
                }}
              >
                <p
                  style={{
                    color: "#003666",
                    fontSize: "16px",
                    fontWeight: "600",
                    marginTop: "4.5%%",
                    paddingTop: "2%",
                    color:"#003666"
                  }}
                >
                  Locations and Policies
                </p>
              </div>
            </Link>
            <Link
              to="#"
              style={{
                listStyle: "none",
                textDecoration: "none",
                marginLeft: "5%",
              }}
            >
              <div
                className="checklist_head_main"
                style={{
                  background: "#EEEEEE",
                  color: "#ffffff",
                  borderRadius: "5px",
                  border: "none",
                  width: "200px",
                  height:"40px",
                  boxShadow: "none",
                }}
              >
                <p
                  style={{
                    color: "#E0791B",
                    fontSize: "16px",
                    fontWeight: "600",
                    marginTop: "4.5%%",
                    paddingTop: "2%",
                  }}
                >
                  QR Code
                </p>
              </div>
            </Link>
          </div>
        </div>   


        <div className="Atten14-1">
          <div className="Atten3-1" style={{height:"max-content", width:"65%", marginLeft:"14rem"}}>
                            <div style={{display:"flex", flexDirection:"row",}}>
                                    <div>
                                    <img src={q} style={{marginLeft:"3rem", marginTop:"1.2rem"}}/>
                                    </div>
                                    <div>
                                    <p style={{color:"#E0791B", fontFamily:"Gorditas", marginTop:"1.5rem",marginLeft:"1rem"}}>  QR CODE </p>
                                    </div>           
                            </div>
                            <hr style={{width:"95%", marginLeft:"1.3rem", marginTop:"-0.2rem"}}/>
                            <p style={{fontFamily:"inter", fontSize:"16px", marginLeft:"3rem"}}>Generate a QR code to let everyone clock in / out easily by scanning with the GroveHR app<br />
                            <span style={{fontFamily:"inter"}}>Start displaying QR Code.</span></p>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div>
                                    <p style={{fontFamily:"inter", fontSize:"16px", marginLeft:"3rem"}}>Auto generate new QR code every *</p>
                                </div>
                                <div style={{marginLeft:"4%"}}>
                                <Dropdown style={{ marginTop: "2%" }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "-10%",
                  fontSize: "16px",
                  width: "5rem",
                }}
              >
                {d}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "4rem" }} className="Atten14-2">
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("1")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      1
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("2")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      2
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("3")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      3
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("5")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                     4
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("5")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      5
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("6")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      6
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("7")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      7
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("8")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      8
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("9")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      9
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("10")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      10
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("11")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      11
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("12")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      12
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("13")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      13
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("14")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      14
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("15")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      15
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("16")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      16
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("17")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      17
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("18")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      18
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("19")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      19
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("20")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      20
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("21")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      21
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("22")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      22
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("23")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      23
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("24")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      24
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("25")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      25
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("26")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      26
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("27")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      27
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("28")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      28
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("29")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      29
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("30")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      30
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("31")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      31
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("32")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      32
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("33")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      33
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("34")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      34
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("35")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      35
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("36")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      36
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("37")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      37
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("38")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      38
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("39")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      39
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("40")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      40
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("41")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      41
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("42")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      42
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("43")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      43
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("44")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      44
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("45")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      45
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("46")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      46
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("47")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      47
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("48")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      48
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("49")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      49
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("50")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      50
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("51")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      51
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("52")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      52
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("53")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      53
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("54")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      54
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("55")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      55
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("56")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      56
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("57")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      57
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("58")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      58
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("59")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      59
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setd("60")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      60
                    </h6>
                  </div>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
                                </div>
                                <div style={{marginLeft:"4%"}}>
                                <Dropdown style={{ marginTop: "2%" }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "-5%",
                  fontSize: "16px",
                  width: "10rem",
                }}
              >
                {e}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "9rem", overflow:"hidden", height:"100px" }} className="Atten14-2">
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => sete("Seconds")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                     Seconds
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => sete("Minutes")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      Minutes
                    </h6>
                  </div>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
                                </div>
                            </div>
                            <div
                className="checklist_head_3"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div
                  className="checklist_pic"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "3%",
                  }}
                >
                    <p style={{fontFamily:"inter", marginLeft:"3rem" }}> Security Type * </p>

                    <div
            className="rec-drop"
            style={{ marginLeft: "23%", position: "relative", marginTop:"-0.8rem" }}
          >
            <Dropdown style={{ marginTop: "2%" }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "2.2%",
                  fontSize: "16px",
                  width: "28rem",
                }}
              >
                {data5}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "27rem" }}>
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
          </div>
          <div className="testing-btn" style={{paddingTop:"5%", marginLeft:"15rem", marginBottom:"1rem"}}>
            
          <Link
                to="#"
                style={{ textDecoration: "none", color: "white" }}
              >
                <button className="testing-button" style={{ width:"20rem", fontFamily:"inter"}}>
             
                Start Generating QR code
             
            </button>
            </Link>
            </div>
          
          </div>
            </div>
            </div>
            </Container>
            </div>
    );
}
export default Attendance2;