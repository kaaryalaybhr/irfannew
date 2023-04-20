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

function Attendance3() {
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
      const [data03, setdata03] = useState("All Status");
      const [data02, setdata02] = useState("All Locations");
      const [checked1,setcheckded1]  = useState(false);
      const [checked2, setcheckded2] = useState(false);
      const [checked3, setcheckded3] = useState(false);
      const [checked4, setcheckded4] = useState(false);
      const [checked5, setcheckded5] = useState(false);
      const click = () => {
        {
            checked1 ? setcheckded1(false) : setcheckded1(true);
        }
}
const click1 = () => {
  {
    checked2 ? setcheckded2(false) : setcheckded2(true);
  }
};
  const click2 = () => {
    {
      checked3 ? setcheckded3(false) : setcheckded3(true);
    }
  };
  const click3 = () => {
    {
      checked4 ? setcheckded4(false) : setcheckded4(true);
    }
  };
  const click4 = () => {
    {
      checked5 ? setcheckded5(false) : setcheckded5(true);
    }
  };

    return (
      <div style={{ boxShadow: "none" }}>
        <Header Attendance="true" />
        <Container>
          <div
            onClick={showsearch}
            className="Atten1"
            style={{ width: "110%", marginLeft: "-12%", marginTop:"1rem" }}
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
                 to="#"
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
            </div>
            </div>


            <div
          style={{
            display: "flex",
            flexDirection: "row",
            width: "103%",
            left: "-6.5%",
            overflow:"hidden",
          }}
          className="RGG"
        >
          <div
            className="rec-drop"
            style={{ marginLeft: "6%", position: "relative", marginTop:"1rem" }}
          >
            <Dropdown style={{ marginTop: "2%", height:"12rem" }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "2.2%",
                  fontSize: "16px",
                  width: "19rem",
                  position:"relative"
                }}
              >
                {data5}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "17.5rem", position:"absolute" }}>
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div
                    style={{ position:"relative" }}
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
              marginLeft: "0%",
              left:"1.7%",
              position: "relative",
              marginTop: "1rem",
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

              <Dropdown.Menu style={{ marginLeft: "6.5rem" }}>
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
            style={{ position: "relative", left: "4%",marginTop:"1rem", marginLeft:"0%", }}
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

              <Dropdown.Menu style={{ marginLeft: "10.5rem"  }}>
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
            style={{ position: "relative", left: "4%",marginTop:"1rem", marginLeft:"2%", }}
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

              <Dropdown.Menu style={{ marginLeft: "10.5rem"  }}>
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata01("Account Team")}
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
          <div className="Attendance" style={{ marginTop: "1.3rem",marginLeft:'1.1rem'}}>
          <Link
                style={{ textDecoration: "none", listStyle: "none" }}
                to="#"
              >
                  <div className="Attendance2">
                    <p>Reject</p>
                  </div>
                </Link>
              </div>    
              <div className="Attendance" style={{ marginTop: "1.3rem",marginLeft:'1.1rem' }}>
          <Link
                style={{ textDecoration: "none", listStyle: "none" }}
                to="#"
              >
                  <div className="Attendance2">
                    <p style={{marginLeft:"-0.5rem"}}>Approved</p>
                  </div>
                </Link>
              </div>      
          </div>
          <div className="Atten3" style={{marginTop:"-10rem"}}>
            <div style={{marginTop:"1rem", marginLeft:"0rem", zIndex:"5"}}>
                <div style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-around",
                position:"relative"
              }}>
                <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Date</p>
              </div>
              <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Clock In</p>
              </div>
              <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Clock Out</p>
              </div>
              <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Work Schedule</p>
              </div>
              <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Logged Time</p>
              </div>
              <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Paid Time</p>
              </div>
              <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Deficit</p>
              </div>
              <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Over Time</p>
              </div>
              <div className="Atten3_1">
                <p style={{marginTop:"0.3rem"}}>Status</p>
              </div>
              <div className="Atten3_1" style={{backgroundColor:"#fff", border:"0px "}}>
               
              </div>
          
            </div>
            <hr />
            <div className="checklist_head_2" style={{marginTop:"0%"}}>
              <div
                className="checklist_head_3"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div
                  className="checklist_pic"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "0%",
                  }}
                ><div
                className="Atten3-2"
                style={{ marginLeft: "1.8%", }}
              >
                <p>22 Apr 2022 (Fri)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "3.4%",  }}
              >
                <p>15:07 (GMT+7)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "4%",  }}
              >
                <p>18:07 (GMT+7)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "6%" }}
              >
                <p>8H</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "9%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8.5%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "9%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8.9%" }}
              >
                <p>3H</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8%" }}
              >
                <p>Pending</p>
              </div>
              <div style={{ marginLeft: "8%" }}>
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
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      ></div>
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      ></div>
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      >
                      </div>
                    </div>
                    <div
                      class="dropdown-menu"
                      aria-labelledby="dropdownMenuButton"
                    >
                      <Link to="/Attendance4" class="dropdown-item">
                        Edit Paid Time
                      </Link>
                      <Link to="/Attendance5" class="dropdown-item">
                        Edit Over Time
                      </Link>
                    </div>
                  </div>
              </div>
              </div>
                <hr style={{marginTop:"-0.3%"}}/>
                </div>
                </div>
                <div className="checklist_head_2" style={{marginTop:"0%"}}>
              <div
                className="checklist_head_3"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div
                  className="checklist_pic"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "0%",
                  }}
                ><div
                className="Atten3-2"
                style={{ marginLeft: "1.8%", }}
              >
                <p>22 Apr 2022 (Fri)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "3.4%",  }}
              >
                <p>15:07 (GMT+7)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "4%",  }}
              >
                <p>18:07 (GMT+7)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "6%" }}
              >
                <p>8H</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "9%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8.5%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "9%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8.9%" }}
              >
                <p>3H</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8%" }}
              >
                <p>Pending</p>
              </div>
              <div style={{ marginLeft: "8%" }}>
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
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      ></div>
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      ></div>
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      >
                      </div>
                    </div>
                    <div
                      class="dropdown-menu"
                      aria-labelledby="dropdownMenuButton"
                    >
                      <Link to="/Attendance4" class="dropdown-item">
                        Edit Paid Time
                      </Link>
                      <Link to="/Attendance5" class="dropdown-item">
                        Edit Over Time
                      </Link>
                    </div>
                  </div>
              </div>
              </div>
                <hr style={{marginTop:"-0.3%"}}/>
                </div>
                </div>
                <div className="checklist_head_2" style={{marginTop:"0%"}}>
              <div
                className="checklist_head_3"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div
                  className="checklist_pic"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "0%",
                  }}
                ><div
                className="Atten3-2"
                style={{ marginLeft: "1.8%", }}
              >
                <p>22 Apr 2022 (Fri)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "3.4%",  }}
              >
                <p>15:07 (GMT+7)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "4%",  }}
              >
                <p>18:07 (GMT+7)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "6%" }}
              >
                <p>8H</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "9%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8.5%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "9%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8.9%" }}
              >
                <p>3H</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8%" }}
              >
                <p>Pending</p>
              </div>
              <div style={{ marginLeft: "8%" }}>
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
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      ></div>
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      ></div>
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      >
                      </div>
                    </div>
                    <div
                      class="dropdown-menu"
                      aria-labelledby="dropdownMenuButton"
                    >
                      <Link to="/Attendance4" class="dropdown-item">
                        Edit Paid Time
                      </Link>
                      <Link to="/Attendance5" class="dropdown-item">
                        Edit Over Time
                      </Link>
                    </div>
                  </div>
              </div>
              </div>
                <hr style={{marginTop:"-0.3%"}}/>
                </div>
                </div>
                <div className="checklist_head_2" style={{marginTop:"0%"}}>
              <div
                className="checklist_head_3"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div
                  className="checklist_pic"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginTop: "0%",
                  }}
                ><div
                className="Atten3-2"
                style={{ marginLeft: "1.8%", }}
              >
                <p>22 Apr 2022 (Fri)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "3.4%",  }}
              >
                <p>15:07 (GMT+7)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "4%",  }}
              >
                <p>18:07 (GMT+7)</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "6%" }}
              >
                <p>8H</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "9%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8.5%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "9%" }}
              >
                <p>1M</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8.9%" }}
              >
                <p>3H</p>
              </div>
              <div
                className="Atten3-2"
                style={{ marginLeft: "8%" }}
              >
                <p>Pending</p>
              </div>
              <div style={{ marginLeft: "8%" }}>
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
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      ></div>
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      ></div>
                      <div
                        className="New__dropdown"
                        style={{ background: "#003666", marginLeft: "1%", marginTop:"10rem" }}
                      >
                      </div>
                    </div>
                    <div
                      class="dropdown-menu"
                      aria-labelledby="dropdownMenuButton"
                    >
                      <Link to="/Attendance4" class="dropdown-item">
                        Edit Paid Time
                      </Link>
                      <Link to="/Attendance5" class="dropdown-item">
                        Edit Over Time
                      </Link>
                    </div>
                  </div>
              </div>
              </div>
                <hr style={{marginTop:"-0.3%"}}/>
                </div>
                </div>
                


            </div>
           
          </div>

            



            </Container>
            </div>
    );
}
export default Attendance3;