import React,{useState} from 'react'
import Offcanvas from "react-bootstrap/Offcanvas";
import {Link} from 'react-router-dom'
import './Performance.css';
import backgroundimg from "../../images/Recruitment jobs page 3.png";
import PerformN from './PerformanceN';
import searchbar from "../../images/search_black_24dp 1.png";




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
                  <Link to="#">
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
                        </div>
                    </div>
                </div>
                <div className="perfom7-1">
                    <div className="perfom7-3">
                        <div className="perfom7-2" >
                            <p style={{marginTop:"0.4rem"}}>Reviewee</p>
                        </div>
                        <div className="perfom7-2">
                            <p style={{marginTop:"0.4rem"}}>Manager</p>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div style={{display:"flex", flexDirection:"Column", marginLeft:"4.8rem", marginTop:"1rem", color:"#003666", fontFamily:"inter"}}>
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
                        <div style={{display:"flex", flexDirection:"Column", marginLeft:"4.2rem", marginTop:"1rem", color:"#003666", fontFamily:"inter"}}>
                            <div>
                                <p>MUSKAN BHATIA</p>
                            </div>
                            <div>
                                <p>MUSKAN BHATIA</p>
                            </div>
                            <div>
                                <p>MUSKAN BHATIA</p>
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