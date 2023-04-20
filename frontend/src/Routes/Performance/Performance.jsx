import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Header from "../../Header";
import searchbar from "../../images/search_black_24dp 1.png";
import { Link } from "react-router-dom";
import airplane from "../../images/mangae review.png";
import off from "../../images/my review.png";
import airplane1 from "../../images/202.png";
import off1 from "../../images/team review.png";
import './Performance.css';
import { Dropdown } from "react-bootstrap";

function Performance() {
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
      const [data01, setdata01] = useState("All Status");

      const [data03, setdata03] = useState("All Type");

    return (
      <div style={{ boxShadow: "none" }}>
        <Header Performance="true" />
        <Container>
            <div style={{display:"flex", flexDirection:"row"}}>
          <div
            onClick={showsearch}
            className="Atten1"
            style={{ width: "150%", marginLeft: "-15%", marginTop:"4rem" }}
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
              <div>
              <Dropdown style={{ marginTop: "-3%", marginLeft:"2rem" }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "3.8%",
                  fontSize: "16px",
                  width: "12rem",
                  height:"3rem"
                }}
              >
                {data03}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "10.5rem", zIndex:5 }}>
                <Dropdown.Item href="#/action-1">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata03("Account Team")}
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
                      onClick={() => setdata03("Designer")}
                    >
                      Designer
                    </h6>
                  </div>
                </Dropdown.Item>
                <Dropdown.Item href="#/action-3">
                  {" "}
                  <div
                    style={{ display: "flex" }}
                    onClick={() => setdata03("Developer")}
                  >
                    <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                      Developer
                    </h6>
                  </div>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            </div>
            <div>
            <Dropdown style={{ marginTop: "-3%", marginLeft:"2rem",  }}>
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="dropdown__status"
                style={{
                  marginLeft: "0%",
                  marginTop: "3.8%",
                  fontSize: "16px",
                  width: "12rem",
                  height:"3rem"
                }}
              >
                {data01}
              </Dropdown.Toggle>

              <Dropdown.Menu style={{ marginLeft: "10.5rem", zIndex:5 }}>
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
            <div className="bog" style={{marginLeft:"2rem"}}>
              <Link to="#">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={off}  className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                 to="/Performance6"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-2rem"}}>
                  <img src={off1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-0.5rem"}}/>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Performance10"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Performance14"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-1.5rem"}} />
                </div>
              </Link>
            </div>
            </div>   
          </div>
          </div>


          <div>
              <div style={{display:"flex", flexDirection:"column"}}>
                      <div className="perfom2">
                            <div style={{display:"flex", flexDirection:"row"}}>
                                <div className="perfom3" style={{paddingTop:"3rem", fontFamily:"inter", fontWeight:"800"}}>
                                 <Link to="/Performance2" style={{textDecoration:"none", color:"#003666"}}><p>Rajwinder Singh</p></Link> 
                                </div>
                                <div className="perfom3" style={{fontFamily:"inter"}}>
                                  <p>Start-Due Date <br /> 05 APR 2022 - 07 APR 2022 </p>
                                </div>
                                <div className="perfom3" style={{fontFamily:"inter"}}>
                                  <p>Review Under Period <br /> 05 APR 2022 - 07 APR 2022 </p>
                                </div>
                                <div className="perfom3" style={{color:"#e0791b", paddingTop:"3rem"}}>
                                  <p>Closed</p>
                                </div>
                                <div className="perfom3" style={{color:"#e0791b", paddingTop:"3.2rem", fontSize:"13px"}}>
                                  <p>View Result</p>
                                </div>
                            </div>
                      </div>
                      <div className="perfom2">
                      <div style={{display:"flex", flexDirection:"row"}}>
                                <div className="perfom3" style={{paddingTop:"3rem", fontFamily:"inter", fontWeight:"800"}}>
                                <Link to="/Performance2" style={{textDecoration:"none", color:"#003666"}}><p>Sales Team</p></Link>
                                </div>
                                <div className="perfom3" style={{fontFamily:"inter"}}>
                                  <p>Start-Due Date <br /> 01 APR 2022 - 09 APR 2022 </p>
                                </div>
                                <div className="perfom3" style={{fontFamily:"inter"}}>
                                  <p>Review Under Period <br /> 25 APR 2022 - 30 APR 2022 </p>
                                </div>
                                <div className="perfom3" style={{color:"#e0791b", paddingTop:"3rem"}}>
                                  <p>Closed</p>
                                </div>
                                <div className="perfom3" style={{color:"#e0791b", paddingTop:"3.2rem", fontSize:"13px"}}>
                                  <p>View Result</p>
                                </div>
                            </div>
                      </div>
              </div>
          </div>
          </Container>
          </div>
    );
}
export default Performance;

