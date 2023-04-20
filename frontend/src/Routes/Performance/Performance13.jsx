import React,{useState} from 'react'
import Offcanvas from "react-bootstrap/Offcanvas";
import {Link} from 'react-router-dom'
import './Performance.css';
import backgroundimg from "../../images/Recruitment jobs page 3.png";
import PerformN from './PerformanceN';
import searchbar from "../../images/search_black_24dp 1.png";
import a from '../../images/bv.png';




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
                >
                  <Link to="/performance11">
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
                >
                  <Link to="/performance12">
                    <a
                      href="#"
                      style={{ backgroundColor: "#003666", color: "#FFF" }}
                    >
                      Overview
                    </a>
                  </Link>
                </li>
                <li
                  className="pro-li-1"
                  style={{ left: "20%" }}                                  
                >
                  <Link to="#">
                    <a
                      href="#"
                      style={{  color: "#003666",backgroundColor: "#FFF" }}
                    >
                      Results
                    </a>
                  </Link>
                </li>
              </ul>
            </div>
            </div>
            </div>B
                 <div className="perfom4" style={{marginTop:"8rem"}}>
                    <div className="perfom5">
                        <div style={{display:"flex", flexDirection:"row"}}>
                                <div
                                    onClick={showsearch}
                                    className="Atten1"
                                    style={{ width: "90%", marginLeft: "5%", marginTop:"2rem" }}>
                                        <div className="Atten" style={{ display: "flex", width: "100%" }}>
                                            <img
                                            src={searchbar}
                                            className="Atten2"
                                            style={{ opacity: opac, position: "absolute", marginTop: "-9.3rem", marginLeft:"1.7rem" }}
                                            />                                        
                                            <input
                                            type="search"
                                            placeholder="Search"
                                            style={{ width: "100%", height: "46px", paddingLeft: "38px" }}
                                            className="Atten3"
                                            onClick={showicon}
                                            />
                                        <div>
                                </div>
                                <div style={{marginLeft:"2rem", color:"#E0791B"}}>
                                    <button className="perfom9-1"> <span style={{fontFamily:"Inter", color:"#E0791B"}}> DOWNLOAD </span></button>
                                </div>
                        </div>
                    </div>
                </div>
                <div className="perfom7-1" style={{width:"505px"}}>
                    <div className="perfom7-3">
                        <div className="perfom7-2" style={{marginLeft:"2rem"}} >
                            <p style={{marginTop:"0.4rem"}}>Reviewee</p>
                        </div>
                        <div className="perfom7-2">
                            <p style={{marginTop:"0.4rem"}}>Summary</p>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{display:"flex", flexDirection:"Column", marginLeft:"2.5rem", marginTop:"1rem", color:"#003666", fontFamily:"inter"}}>
                            <div>
                                <p>Mridul Bhatia</p>
                            </div>
                            <div>
                                <p>Sumit Sugathan</p>
                            </div>
                            <div>
                                <p>Sumit Sugathan</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"Column", marginLeft:"8rem", marginTop:"1rem", color:"#003666", fontFamily:"inter"}}>
                            <div>
                                <p>-</p>
                            </div>
                            <div>
                                <p>-</p>
                            </div>
                            <div>
                                <p>-</p>
                            </div>
                        </div>
                        <div style={{display:"flex", flexDirection:"Column", marginLeft:"6.5rem", marginTop:"1rem", color:"#E0791B", fontFamily:"inter", fontSize:"13px"}}>
                            <div style={{marginTop:"-0.5rem"}}>
                                <button  className="perfom13-1">   <span style={{fontFamily:"gorditas", color:"#E0791B", fontSize:"12px", paddingLeft:"0.5rem"}}>View Result</span></button>
                            </div>
                            <div style={{marginTop:"0.4rem"}}>
                            <button  className="perfom13-1" style={{marginTop:"0.2rem"}}>   <span style={{fontFamily:"gorditas", color:"#E0791B", fontSize:"12px", paddingLeft:"0.5rem"}}>View Result</span></button>
                            </div>
                            <div style={{marginTop:"0.4rem"}}>
                            <button  className="perfom13-1" style={{marginTop:"0.2rem"}}>   <span style={{fontFamily:"gorditas", color:"#E0791B", fontSize:"12px", paddingLeft:"0.5rem"}}>View Result</span></button>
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