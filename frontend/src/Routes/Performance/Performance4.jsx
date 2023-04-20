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

  const [name, setname] = useState("Vishal Kapoor");
  const [number, setnumber] = useState("989956727");
  const [email, setemail] = useState("VishalKapoor507@gmail");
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
                  onClick={() => {showdata("Profile")
                                   setprofilec("#FFFFFF")
                                    setcommentc("");
                                  setevaluatec("");
                                  setactivityc("");
                                  setprofilecc("#003666");
                                  setcommentcc("#FFFFFF");
                                  setevaluatecc("#FFFFFF");
                                  setactivitycc("#FFFFFF");
                                   }}
                >
                  <Link to="/Performance2">
                    <a
                      href="#"
                      style={{ backgroundColor: "#003666", color: "#FFF" }}
                    >
                      Result
                    </a>
                  </Link>
                </li>
                <li
                  className="pro-li-1"
                  style={{ left: "20%" }}
                  onClick={() => {showdata("Evaluatedata")
                                           setprofilec("");
                                           setcommentc("");
                                           setevaluatec("#FFFFFF");
                                           setactivityc("");
                                           setprofilecc("#FFFFFF");
                                           setcommentcc("#FFFFFF");
                                           setevaluatecc("#003666");
                                           setactivitycc("#FFFFFF");}}
                >
                  <Link to="/Performance3">
                    <a
                      href="#"
                      style={{ backgroundColor: "#003666", color: "#FFF" }}
                    >
                      Assessments
                    </a>
                  </Link>
                </li>
                <li
                  className="pro-li-1"
                  style={{ left: "20%" }}
                  onClick={() => {showdata("Comment")
                                     setprofilec("");
                                     setcommentc("#FFFFFF");
                                     setevaluatec("");
                                     setactivityc("");
                                     setprofilecc("#FFFFFF");
                                     setcommentcc("#003666");
                                     setevaluatecc("#ffffff");
                                     setactivitycc("#FFFFFF"); }}
                >
                  <Link>
                    <a
                      href="#"
                      style={{ backgroundColor: "#FFFFFF", color: "#003666" }}
                    >
                      Feedback
                    </a>
                  </Link>
                </li>
                <li
                  className="pro-li-1"
                  style={{ left: "20%" }}
                  onClick={() => {showdata("Activitydata") 
                  
                                      setprofilecc("#FFFFFF");
                                      setcommentcc("#FFFFFF");
                                      setevaluatecc("#ffffff");
                                      setactivitycc("#003666");
                                      setprofilec("");
                                       setcommentc("");
                                       setevaluatec("");
                                      setactivityc("#FFFFFF");
                                     
                }}
                >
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
                 <div className="perfom5" style={{width:"85%", marginLeft:"4rem", height:"47rem"}}>
                    </div>
                    
                 </div>
            </Offcanvas>
            </div>
            
  );
}
export default Performance;