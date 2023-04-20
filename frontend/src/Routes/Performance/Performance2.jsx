import React,{useState} from 'react'
import Offcanvas from "react-bootstrap/Offcanvas";
import {Link} from 'react-router-dom'
import './Performance.css';
import backgroundimg from "../../images/Recruitment jobs page 3.png";
import PerformNav from './PerformNav';




function Performance() {
  /* validation*/
  const initialValues = {
    name: "",
    emailaddress: "",
    number: "",
    lastname: "",
    skill: "",
    source: "",
    tag: "",
    cv: "",
    coverletter: "",
  };
  const [profilec,setprofilec] = useState("#FFFFFF");
  const [evaluatec,setevaluatec] = useState("");
  const [commentc,setcommentc] = useState("");
  const [activityc,setactivityc] = useState("");

 const [profilecc, setprofilecc] = useState("#003666");
 const [evaluatecc, setevaluatecc] = useState("#FFFFFF");
 const [commentcc, setcommentcc] = useState("#FFFFFF");
 const [activitycc, setactivitycc] = useState("#FFFFFF");
  

  /*validations*/
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [datashow,setdatashow] = useState("Result");

  const showdata = (e) => {
       setdatashow(e);
  };
  return (
    <div style={{ overflow: "auto" }}>
      <Link to="/Performance">
        {" "}
        <img src={backgroundimg} />
      </Link>
      <Offcanvas
        show="true"
        onHide={handleClose}
        placement="end"
        className="off-canvas"
        style={{marginTop:"0.1rem",}}
      >
        <div className="circle-nav"></div>
        <PerformNav />
        <div className="pro-3" style={{ height: "100%" }}>
          <div className="pro-4" style={{ display: "flex", marginTop:"11rem" }}>
            <div className="pro-5">
              <ul className="pro-ul">
                <li
                  className="pro-li"
                  style={{left:"-10%"}}
                  id="li-1"
                >
                  <Link to="#">
                    <a
                      href="#"
                      style={{ backgroundColor: "#FFFFFF", color: "#003666" }}
                    >
                      Result
                    </a>
                  </Link>
                </li>
                <li
                  className="pro-li-1"
                  style={{ left: "20%" }}
                >
                  <Link to="/Performance3">
                    <a
                      href="#"
                      style={{ backgroundColor: "#003666", color: "#FFF" }}
                    >
                      Assessment
                    </a>
                  </Link>
                </li>
                <li
                  className="pro-li-1"
                  style={{ left: "20%" }}
                >
                  <Link to="/Performance4">
                    <a
                      href="#"
                      style={{ backgroundColor: "#003666", color: "#FFF" }}
                    >
                      Feedback
                    </a>
                  </Link>
                </li>
                <li
                  className="pro-li-1"
                  style={{ left: "20%" }}>
                  <Link to="/Performance5">
                    <a
                      href="#"
                      style={{  color: "#FFF",backgroundColor: "#003666" }}
                    >
                      Recognition
                    </a>
                  </Link>
                </li>
              </ul>
            </div>
            </div>
            </div>
                 <div className="perfom4">
                    <div className="perfom5">
                      <div style={{marginLeft:"2rem", marginTop:"1rem", fontFamily:"gorditas", color:"#E0791B"}}>
                        <p>MANAGER SUMMARY</p>
                      </div>
                      <div style={{marginLeft:"2rem", marginTop:"1rem", fontFamily:"gorditas",}}>
                        <p>SUMIT SUGATHAN</p>
                      </div>
                      <div style={{marginLeft:"2rem", marginTop:"1rem",}} className="perfom6">
                        <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                      </div>
                    </div>
                 </div>
            </Offcanvas>
            </div>
            
  );
}
export default Performance;