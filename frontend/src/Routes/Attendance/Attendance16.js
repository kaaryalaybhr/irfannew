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
import q from "../../images/buld.png"
import qq from "../../images/fc.png"



function Attendance2() {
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
                    color: "#003666",
                    fontSize: "16px",
                    fontWeight: "600",
                    marginTop: "4.5%%",
                    paddingTop: "2%",
                    color:"#E0791B"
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
                            <div style={{display:"flex", flexDirection:"row",}}>
                                    <div>
                                    <img src={q} style={{marginLeft:"3rem", marginTop:"1rem"}}/>
                                    </div>
                                    <div>
                                    <p style={{color:"#E0791B", fontFamily:"Gorditas", marginTop:"1.5rem",marginLeft:"1rem"}}>  Beyond Human Resource </p>
                                    </div>        
                            </div>
                            <hr style={{width:"95%", marginLeft:"1.3rem", marginTop:"-0.2rem"}}/>
                            <div>
                              <Link to="/Attendance17">
                                <img src={qq} style={{marginLeft:"48rem", width:"20px", marginTop:"-1.5rem"}}/>
                              </Link>
                            </div>
                            <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{display:"flex", flexDirection:"column", marginLeft:"3rem", fontFamily:"inter"}}>
                                <div>
                                <p>Clocking in/out from </p>
                                </div>
                                <div>
                                <p>QR Code </p>
                                </div>
                                <div>
                                <p>Geofencing </p>
                                </div>
                                <div>
                                <p>Accurate Address</p>
                                </div>
                                <div>
                                <p>Radius</p>
                                </div>
                                <div>
                                <p>Policy</p>
                                </div>
                            </div>
                            <div style={{display:"flex", flexDirection:"column",marginLeft:"3rem", fontFamily:"inter", color:"#003666"}}>
                                <div>
                                <p>Desktop </p>
                                </div>
                                <div>
                                <p>Yes </p>
                                </div>
                                <div>
                                <p>Inactive </p>
                                </div>
                                <div>
                                <p>- </p>
                                </div>
                                <div>
                                <p>- </p>
                                </div>
                                <div>
                                <p>- </p>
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
