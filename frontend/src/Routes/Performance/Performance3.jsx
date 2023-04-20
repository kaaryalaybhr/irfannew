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
                  <Link>
                    <a
                      href="#"
                      style={{ backgroundColor: "#FFF", color: "#003666" }}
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
                  <Link to="/Performance4">
                    <a
                      href="#"
                      style={{ backgroundColor: "#003666", color: "#FFFx" }}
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
                 <div className="perfom4" style={{height:"max-content", paddingBottom:"5rem"}}>
                    <div className="perfom5" style={{width:"85%", marginLeft:"4rem", height:"max-Content"}}>
                        <div style={{marginLeft:"2rem", marginTop:"1rem", fontFamily:"gorditas", color:"#E0791B"}}>
                        <p>SELF ASSESSMENTS</p>
                        </div>
                        <div style={{display:"flex", flexDirection:"column"}}>
                            <div className="perfom7">
                                <div className="perfom8">
                                <p>MKT CONETNT AND BRANDING SELF-REVIEW </p>
                                <p style={{fontFamily:"inter"}}>BRAND & CONTENT PERFORMANCE (LAST QUARTER)</p>
                                <p style={{fontFamily:"inter"}}>1.  From 1 to 10, how would you assess your performance in ramping up </p>
                                <p style={{fontFamily:"inter", marginLeft:"1.2rem"}}>    the production efforts ? *</p>
                                <p>MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                </div>
                                </div>
                            </div>
                            <div className="perfom7">
                                <div className="perfom8">
                                <p>MKT CONETNT AND BRANDING SELF-REVIEW </p>
                                <p style={{fontFamily:"inter"}}>BRAND & CONTENT PERFORMANCE (LAST QUARTER)</p>
                                <p style={{fontFamily:"inter"}}>2.  From 1 to 10, how would you assess your performance in ramping up </p>
                                <p style={{fontFamily:"inter", marginLeft:"1.2rem"}}>    the production efforts ? *</p>
                                <p>MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                </div>
                                </div>
                            </div>
                            <div className="perfom7">
                                <div className="perfom8">
                                <p>MKT CONETNT AND BRANDING SELF-REVIEW </p>
                                <p style={{fontFamily:"inter"}}>BRAND & CONTENT PERFORMANCE (LAST QUARTER)</p>
                                <p style={{fontFamily:"inter"}}>3.  From 1 to 10, how would you assess your performance in ramping up </p>
                                <p style={{fontFamily:"inter", marginLeft:"1.2rem"}}>    the production efforts ? *</p>
                                <p>MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                </div>
                                </div>
                            </div>
                            <div className="perfom7">
                                <div className="perfom8">
                                <p>MKT CONETNT AND BRANDING SELF-REVIEW </p>
                                <p style={{fontFamily:"inter"}}>BRAND & CONTENT PERFORMANCE (LAST QUARTER)</p>
                                <p style={{fontFamily:"inter"}}>4.  From 1 to 10, how would you assess your performance in ramping up </p>
                                <p style={{fontFamily:"inter", marginLeft:"1.2rem"}}>    the production efforts ? *</p>
                                <p>MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                </div>
                                </div>
                            </div>
                            <div className="perfom7">
                                <div className="perfom8">
                                <p>MKT CONETNT AND BRANDING SELF-REVIEW </p>
                                <p style={{fontFamily:"inter"}}>BRAND & CONTENT PERFORMANCE (LAST QUARTER)</p>
                                <p style={{fontFamily:"inter"}}>5.  From 1 to 10, how would you assess your performance in ramping up </p>
                                <p style={{fontFamily:"inter", marginLeft:"1.2rem"}}>    the production efforts ? *</p>
                                <p>MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                </div>
                                </div>
                            </div>
                            </div>
                            <div style={{marginLeft:"2rem", marginTop:"2rem", fontFamily:"gorditas", color:"#E0791B"}}>
                                <p>SELF REFLECTION</p>
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                    <div className="perfom9">
                                        <div className="perfom8">
                                        <p style={{fontFamily:"inter" }}>1.   What were your top 3 contributions in the last quarter ? *</p>
                                        <p >MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                            <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="perfom9">
                                        <div className="perfom8">
                                        <p style={{fontFamily:"inter" }}>2.   What existing strengths do you want to develop further ? *</p>
                                        <p >MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                            <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="perfom9">
                                        <div className="perfom8">
                                        <p style={{fontFamily:"inter" }}>3.   What do you think you need to do differently next quarter ? *</p>
                                        <p >MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                            <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="perfom9">
                                        <div className="perfom8">
                                        <p style={{fontFamily:"inter", fontSize:"15px" }}>4.   What support do you need from the management / leadership team ? *</p>
                                        <p >MUSKAN BHATIA / CEO / OWNER / FOUNDER</p>
                                            <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                            <div style={{marginLeft:"2rem", marginTop:"2rem", fontFamily:"gorditas", color:"#E0791B"}}>
                                <p>MANAGER ASSESSMENT</p>
                            </div>
                                    <div style={{display:"flex", flexDirection:"column"}}>
                                        <div className="perfom7">
                                            <div className="perfom8">
                                                <p>MKT CONETNT AND BRANDING SELF-REVIEW </p>
                                                <p style={{fontFamily:"inter"}}>BRAND & CONTENT PERFORMANCE (LAST QUARTER)</p>
                                                <p style={{fontFamily:"inter"}}>1.  From 1 to 10, how would you assess MUSKAN BHATIA's overall</p>
                                                <p style={{fontFamily:"inter", fontSize:"15px", marginLeft:"1rem"}}>    performance in regards to the Content & Brand goals ? *</p>
                                                <p>SUMIT SUGATHAN / HRBP Manager</p>
                                                <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="perfom7">
                                        <div className="perfom8">
                                            <p>MKT CONETNT AND BRANDING SELF-REVIEW </p>
                                            <p style={{fontFamily:"inter"}}>BRAND & CONTENT PERFORMANCE (LAST QUARTER)</p>
                                            <p style={{fontFamily:"inter"}}>2.  What are your top 3 recommendations for MUSKAN BHATIA to </p>
                                            <p style={{fontFamily:"inter", marginLeft:"1.2rem"}}>    IMPROVE ? *</p>
                                            <p>SUMIT SUGATHAN / HRBP Manager</p>
                                            <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                            <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                        </div>
                                    </div>
                                </div>
                        </div>
                        <div style={{marginLeft:"2rem", marginTop:"2rem", fontFamily:"gorditas", color:"#E0791B"}}>
                                <p>MANAGER SUMMARY</p>
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                    <div className="perfom9">
                                        <div className="perfom8">
                                        <p style={{fontFamily:"inter" }}>1. Write summary *</p>
                                        <p >SUMIT SUGATHAN / HRBP Manager</p>
                                            <div style={{marginLeft:"0rem", marginTop:"0rem", width:"33.5rem"}} className="perfom6">
                                                <p style={{marginLeft:"1rem", marginTop:"0.7rem", fontFamily:"inter", color:"#BBBBBF"}}>Not Answered</p>
                                            </div>
                                        </div>
                                    </div>
                            </div>                    
                    </div>
                 </div>
            </Offcanvas>
            </div>
            
  );
}
export default Performance;