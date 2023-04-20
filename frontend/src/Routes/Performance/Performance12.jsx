import React,{useState} from 'react'
import Offcanvas from "react-bootstrap/Offcanvas";
import {Link} from 'react-router-dom'
import './Performance.css';
import backgroundimg from "../../images/Recruitment jobs page 3.png";
import PerformN from './PerformanceN';
import b from '../../images/00.png';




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
      <Link to="/Performance10">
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
        <PerformN />
        <div className="pro-3" style={{ height: "100%" }}>
          <div className="pro-4" style={{ display: "flex", marginTop:"7rem" }}>
            <div className="pro-5">
              <ul className="pro-ul">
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
                  <Link to="/Performance11">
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
                  <Link to="#">
                    <a
                      href="#"
                      style={{ backgroundColor: "#FFF", color: "#003666" }}
                    >
                      Overview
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
                  <Link to="/performance13">
                    <a
                      href="#"
                      style={{  color: "#FFF",backgroundColor: "#003666" }}
                    >
                      Results
                    </a>
                  </Link>
                </li>
              </ul>
            </div>
            </div>
            </div>
                 <div className="perfom8-10" style={{marginTop:"8rem"}}>
                    <p className='perfom8-1'>PROGRESS & TIMELINE</p>
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div className="perfom8-2">
                              <img src={b} className="perfom6-1" style={{marginTop:"1rem", marginLeft:"5.5rem"}}/>
                                <p style={{fontSize:"13px", marginLeft:"0rem", marginTop:"0.5rem", fontFamily:"inter", justifyContent:"center", textAlign:"center"}}>Self Reviews <br /> 0/3 Submitted</p>
                                  <div style={{display:"flex", flexDirection:"row"}}>
                                    <div style={{display:"flex", flexDirection:"column"}}>
                                        <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"12px", marginTop:"0rem"}}>
                                        <p>START DATE</p>
                                        </div>
                                        <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"12px", marginTop:"0.7rem"}}>
                                        <p>END DATE</p>
                                        </div>
                                    </div>
                                    <div style={{display:"flex", flexDirection:"column"}}>
                                        <div style={{marginLeft:"1.5rem",fontFamily:"gorditas",color:"#003666", fontSize:"12px", marginTop:"0rem"}}>
                                        <p>05 Apr 2022</p>
                                        </div>
                                        <div style={{marginLeft:"1.5rem",fontFamily:"gorditas",color:"#003666", fontSize:"12px", marginTop:"0.7rem"}}>
                                        <p>06 Apr 2022</p>
                                        </div>
                                    </div>
                                  </div>                          
                            </div>
                            <div className="perfom8-2">
                              <img src={b} className="perfom6-1" style={{marginTop:"1rem", marginLeft:"5.5rem"}}/>
                                <p style={{fontSize:"13px", marginLeft:"0rem", marginTop:"0.5rem", fontFamily:"inter", justifyContent:"center", textAlign:"center"}}>Self Reviews <br /> 0/3 Submitted</p>
                                  <div style={{display:"flex", flexDirection:"row"}}>
                                    <div style={{display:"flex", flexDirection:"column"}}>
                                        <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"12px", marginTop:"0rem"}}>
                                        <p>START DATE</p>
                                        </div>
                                        <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"12px", marginTop:"0.7rem"}}>
                                        <p>END DATE</p>
                                        </div>
                                    </div>
                                    <div style={{display:"flex", flexDirection:"column"}}>
                                        <div style={{marginLeft:"1.5rem",fontFamily:"gorditas",color:"#003666", fontSize:"12px", marginTop:"0rem"}}>
                                        <p>05 Apr 2022</p>
                                        </div>
                                        <div style={{marginLeft:"1.5rem",fontFamily:"gorditas",color:"#003666", fontSize:"12px", marginTop:"0.7rem"}}>
                                        <p>06 Apr 2022</p>
                                        </div>
                                    </div>
                                  </div>                          
                            </div>
                        </div>
                        <p className='perfom8-1' style={{marginTop:"3rem"}}>DETAILS</p>
                        <div className='perfom8-3'>
                          <div style={{display:"flex", flexDirection:"row"}}>
                              <div style={{display:"flex", flexDirection:"column"}}>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"14px", marginTop:"1rem"}}>
                                  <p>REVIEW UNDER PERIOD</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>CREATED DATE</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>LAUNCHED BY</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>TEMPLATE NAME</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>REVIEW TYPE</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>RATING TYPE</p>
                                </div>
                              </div>
                              <div style={{display:"flex", flexDirection:"column"}}>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#003666", fontSize:"14px", marginTop:"1rem"}}>
                                  <p>04 APR 2022 - 05 APR 2022</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#003666", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>03 APR 2022</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#003666", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>MUSKAN BHATIA</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#003666", fontSize:"12px", marginTop:"0.1rem"}}>
                                  <p>MKT CONTENT AND BRANDING PERFORMANCE REVIEW</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#003666", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>QRG CHART</p>
                                </div>
                                <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#003666", fontSize:"14px", marginTop:"0.1rem"}}>
                                  <p>RATINGLESS</p>
                                </div>
                              </div>
                          </div>
                        </div>
                        <p className='perfom8-1' style={{marginTop:"3rem"}}>PARTICIPANTS</p>
                        <div className='perfom8-4'>
                          <div style={{display:"flex", flexDirection:"row"}}>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                  <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"14px", marginTop:"1.5rem"}}>
                                    <p>REVIEWEES</p>
                                  </div>
                                  <div style={{marginLeft:"2rem",fontFamily:"gorditas",color:"#E0791B", fontSize:"14px", marginTop:"0.1rem"}}>
                                    <p>REVIEWERS</p>
                                  </div>
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                  <div style={{marginLeft:"7rem",fontFamily:"gorditas",color:"#003666", fontSize:"14px", marginTop:"1.5rem"}}>
                                    <p>3</p>
                                  </div>
                                  <div style={{marginLeft:"7rem",fontFamily:"gorditas",color:"#003666", fontSize:"14px", marginTop:"0.1rem"}}>
                                    <p>1</p>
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