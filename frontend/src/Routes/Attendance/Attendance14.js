import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Header from "../../Header";
import searchbar from "../../images/search_black_24dp 1.png";
import { Link } from "react-router-dom";
import airplane from "../../images/employee attendence.png";
import off from "../../images/attendence.png";
import airplane1 from "../../images/202.png";
import off1 from "../../images/team attendance.png";
import { Dropdown } from "react-bootstrap";
import './Attendance2.css';



function Attendance2() {
    const date = new Date();
    const futureDate = date.getDate() + 3;
    date.setDate(futureDate);
    const defaultValue = date.toLocaleDateString("en-CA");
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
      

const [d, setd] = useState("Days");
const [e, sete] = useState("Monthly");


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
              to="#"
              style={{
                listStyle: "none",
                textDecoration: "none",
                backgroundColor: "#ffffff",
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
                    color: "#E0791B",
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
                  }}
                >
                  Locations and Policies
                </p>
              </div>
            </Link>
            <Link
              to="/Attendance18"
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
            <div
              className="checklist_3"
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-around",
              }}
            ><Link to="#"
            className="Atten3_1"
                style={{ width: "20%", backgroundColor: "#FAFAFA", borderRadius:"6px", marginTop:"1rem", marginLeft:"2rem", textDecoration:"none" }}>
              <div
              >
                <p style={{marginTop:"0.3rem", color:"#e0791b"}}>GENERAL</p>
              </div>
              </Link>
              <Link to="/Attendance15" className="Atten3_1" style={{ width: "25%", borderRadius:"6px", marginTop:"1rem", textDecoration:"none"  }} >
              <div>
                <p style={{marginTop:"0.3rem", color:"#003666"}}>PERSON IN CHARGE</p>
              </div>
              </Link>
            </div>
            <hr style={{width:"95%", marginLeft:"1.3rem", border:"0.5px"}} />
            <div className="checklist_head_2">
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
                    <p style={{fontFamily:"inter", marginLeft:"3rem" }}> TOTAL HOURS CALCULATION * </p>

                    <div
            className="rec-drop"
            style={{ marginLeft: "7%", position: "relative", marginTop:"-0.8rem" }}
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
                    <p style={{fontFamily:"inter", marginLeft:"3rem" }}> ATTENDANCE START DATE * </p>

                    <div className="rec-drop timeoff-date"
                    style={{
                        position: "relative",
                        left: "6.8%",
                        marginTop:"-1%",
                        width:"52%",
                        marginLeft: "2%",
                        height: "40px",
                    }}>
                            <input
                    id="dateRequired"
                    type="date"
                    name="dateRequired"
                    defaultValue={defaultValue}
                    className="timeoff-dateinput"/>
            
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
                    <p style={{fontFamily:"inter", marginLeft:"3rem" }}> ATTENDANCE APPROVAL CYCLE * </p>

                    <div style={{marginLeft:"5%"}}>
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
              </Dropdown.Menu>
            </Dropdown>
              </div>
              <div style={{marginLeft:"2%"}}>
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
                    onClick={() => sete("Monthly")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                     Monthly
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => sete("Yearly")}
                  >
                    <h6 style={{ marginLeft: "1%", marginTop: "5%" }}>
                      Yearly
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
                    <p style={{fontFamily:"inter", marginLeft:"3rem" }}> REPEAT ON * </p>

                    <div
            className="rec-drop"
            style={{ marginLeft: "23.2%", position: "relative", marginTop:"-0.8rem" }}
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
                    <p style={{fontFamily:"inter", marginLeft:"3rem" }}> LOCATIONS * </p>

                    <div
            className="rec-drop"
            style={{ marginLeft: "23.2%", position: "relative", marginTop:"-0.8rem" }}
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
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>      
            </Container>
            </div>
    );
}
export default Attendance2;
