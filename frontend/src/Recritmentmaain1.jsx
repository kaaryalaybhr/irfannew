import React, { useEffect, useState, Container } from "react";
import { Row, Col } from "react-bootstrap";
import jobs from "./images/jobs.png";
import candidate from "./images/candidate.png";
import { Link } from "react-router-dom";
import setting from "./images/202.png";
import searchbar from "./images/search_black_24dp 1.png";
import Header from "./Header";
import './Recrutmentmain.css';
import xz from "./images/image 127.png";
import xz1 from "./images/download 5.png";

export default function Recritmentmain1() {
  const [opac, setopac] = useState("10");
  const [data, setdata] = useState(true);
  const [back, setback] = useState("none");
  const det = ["Full Name", "Email", "Phone Number", "CV", "Created Dtae", "Stage", "Application ID"];
  const name = ["Applicant Name"];
  const options = ['Hired', 'Applied', 'Rejected'];

  const namelist=[];
  for (let i = 0; i < 5; i++) {
    namelist.push(<p key={i}>{name}</p>);
  }
  const email = ["exam@gmail.com"];
  const emaillist=[];
  for (let i = 0; i < 5; i++) {
    emaillist.push(<p key={i}>{email}</p>);
  }
  const Phonenumber = ["+91 0123456789"];
  const Phonenumberlist=[];
  for (let i = 0; i < 5; i++) {
    Phonenumberlist.push(<p key={i}>{Phonenumber}</p>);
  }
  const CV = ["image"];
  const CVlist=[];
  for (let i = 0; i < 5; i++) {
    CVlist.push(<p key={i}><img src={xz1} className="NW5" alt="a" /></p>);
  }
  const Createddate = ["28 MAY 2023"];
  const Createddatelist=[];
  for (let i = 0; i < 5; i++) {
    Createddatelist.push(<p key={i}>{Createddate}</p>);
  }
  const Stage = ["Heired"];
  const Stagelist=[];
  for (let i = 0; i < 5; i++) {
    Stagelist.push(<p key={i}>
    <select className="NW6">
      {options.map((option, index) => (
        <option key={index} value={option}>{option}</option>
      ))}
    </select>
    </p>);
  }
  const Appication = ["KY0129"];
  const Appicationlist=[];
  for (let i = 0; i < 5; i++) {
    Appicationlist.push(<p key={i}>{Appication}</p>);
  }
  const showsearch = () => { setopac("0.1");};
    const showicon = (e) => {
        if (data) {
          setdata(false);
        } else {
          setdata(true);
          setopac("10");
        }
      };

  return (
    <div style={{ overflow: "hidden" }}>
      <div style={{ filter: back }}>
        <Header Recruitment="true" />
        <Row>
          <Col>
            <div onClick={showsearch} className="ma">
              <div className="block" style={{ display: "flex" }}>
                <img src={searchbar} className="se" style={{ opacity: opac }} />
                <input type="search" placeholder="Search" style={{ width: "60%", paddingLeft: "50px" }} className="rec-se" onClick={showicon}/>
                <div className="bog">
              <Link to="/Recrutiment">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={jobs} title="jobs" className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"1rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Candidate"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={candidate} className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"-0.5rem"}}/>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Hire"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={setting} className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"-1.5rem"}} />
                </div>
              </Link>
            </div>
              </div>
            </div>
          </Col>
        </Row>
        <div className="digital" style={{display: "flex",justifyContent: "space-between",width: "100%",}} >
          <div className="di-2">
            <p className="di-1" style={{marginLeft:"-5rem", }}>Digital Marketing Executive</p>
          </div>
          <div className="di-3" style={{ display: "flex" }}>
            <div style={{ display: "flex"}} className="icons-div">
              <Link to="/Act" style={{textDecoration:"none"}}>
                <div class="boxa" style={{marginLeft:"-53rem",}}>
                  <i class="fa fa-history"></i>
                </div>
              </Link>
              <Link to="/Edi" style={{textDecoration:"none"}}>
                <div class="boxa" style={{marginLeft:"-51rem",}}>
                  <i class="fa fa-edit" ></i>
                </div>
              </Link>
              <Link to="/Del" style={{textDecoration:"none"}}>
                <div class="boxa" style={{marginLeft:"-49.1rem",}}>
                  <i class="fa fa-trash"></i>
                </div>
              </Link>
              <Link to="/Recrutimentmain">
                <div>
                  <img src={xz} alt="as" className="NW1" />
                </div>
              </Link>
            </div>
          </div>
        </div>
        <div className="NW2">
            <div style={{display:"flex", flexDirection:"row"}}>
                    {det.map((value) => (
                        <div className="NW3">{value}</div>
                    ))}
            </div>
            <div style={{display:"flex", flexDirection:"row"}}>
              <div style={{display:"flex", flexDirection:"column"}}>
                <div className="NW4"> {namelist}</div>
              </div>
              <div style={{display:"flex", flexDirection:"column"}}>
                <div className="NW4"> {emaillist}</div>
              </div>
              <div style={{display:"flex", flexDirection:"column"}}>
                <div className="NW4" style={{marginLeft:"1rem"}}>{Phonenumberlist}</div>
              </div>
              <div style={{display:"flex", flexDirection:"column"}}>
                <div className="NW4">{CVlist}</div>
              </div>
              <div style={{display:"flex", flexDirection:"column"}}>
                <div className="NW4" style={{marginLeft:"4.7rem"}}> {Createddatelist}</div>
              </div>
              <div style={{display:"flex", flexDirection:"column"}}>
                <div className="NW4" style={{marginLeft:"4.7rem"}}> {Stagelist}</div>
              </div>
              <div style={{display:"flex", flexDirection:"column"}}>
                <div className="NW4" style={{marginLeft:"4rem"}}> {Appicationlist}</div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}