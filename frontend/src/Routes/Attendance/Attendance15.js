import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Header from "../../Header";
import searchbar from "../../images/search_black_24dp 1.png";
import { Link } from "react-router-dom";
import airplane from "../../images/employee attendence.png";
import off from "../../images/attendence.png";
import airplane1 from "../../images/202.png";
import off1 from "../../images/team attendance.png";
import './Attendance2.css';
import q from "../../images/awq.png"



function Attendance2() {
    const date = new Date();
    const futureDate = date.getDate() + 3;
    date.setDate(futureDate);
    const defaultValue = date.toLocaleDateString("en-CA");
    const [opac, setopac] = useState("10");
    const showsearch = () => {
        setopac("0.1");
      };
      const [opaca, setopaca] = useState("10");
    const showsearcha = () => {
        setopaca("0.1");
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
            ><Link to="/Attendance14"
            className="Atten3_1"
                style={{ width: "20%", backgroundColor: "#FAFAFA", borderRadius:"6px", marginTop:"1rem", marginLeft:"2rem", textDecoration:"none" }}>
              <div
              >
                <p style={{marginTop:"0.3rem", color:"#003666"}}>GENERAL</p>
              </div>
              </Link>
              <Link to="#" className="Atten3_1" style={{ width: "25%", borderRadius:"6px", marginTop:"1rem", textDecoration:"none"  }} >
              <div>
                <p style={{marginTop:"0.3rem", color:"#e0791b"}}>PERSON IN CHARGE</p>
              </div>
              </Link>
            </div>
            <hr style={{width:"95%", marginLeft:"1.3rem", border:"0.5px"}} />
            <p style={{marginLeft:"5.5rem", color:"#BBBBBF",fontFamily:"inter"}}> <img src={q} style={{marginRight:"1rem"}}/>The person in charge will get notified when an employee's attendance is updated</p>
            <div
            onClick={showsearcha}
            className="Atten1"
            style={{ width: "100%", marginLeft: "0%", marginTop:"1rem" }}
          >
            <div className="Atten" style={{ display: "flex", width: "100%", marginLeft:"1rem" }}>
              <img
                src={searchbar}
                className="Atten15-1"
                style={{ opacity: opaca, position: "relative", marginTop: "0%", Left:"4%"}}
              />
  
              <input
                type="search"
                placeholder="Search"
                style={{ width: "70%", height: "46px", paddingLeft: "38px", backgroundColor:"#fafafa" }}
                className="Atten3"
                onClick={showicon}
              />
              </div>
              </div>
              <div style={{justifyContent:"space-around", flexDirection:"row", display:"flex", marginBottom:"5rem"}}>
                <p style={{fontFamily:"inter", marginTop:"1rem"}}>MUSKAN BHATIA</p>
                <div>
                <p style={{fontFamily:"inter", marginTop:"1rem"}}>hr@beyondhumanresource.com</p>
                </div>
                <div>
                <p style={{fontFamily:"inter", marginTop:"1rem", color:"#BBBBBF"}}>Remove</p>
                </div>
              </div>

            </div>
        </div>
    </Container>
</div>
);
}
export default Attendance2;
