import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Header from "./Header";
import airplane from "./images/onboard2.png";
import airplane1 from "./images/202.png";
import './CheckList1.css'
import off from "./images/todo.png";
import searchbar from "./images/search_black_24dp 1.png";
import { Link } from "react-router-dom";
import Maskjob4 from "./images/Mask group--1.png";
import off1 from "./images/offboard.png";
function CheckList20() {
  const [data, setdata] = useState(true);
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
  const [dec,setdec] = useState(false);
  const [dec1,setdec1] = useState(false);
  const [dec2,setdec2] = useState(false);
  const [dec3,setdec3] = useState(false);
  const clickonDul = ()=>{
    setdec1(true);
  }
  const clicknew = ()=>{
    setdec2(true);
  }
  const clickdel = ()=>{
    setdec3(true);
  }
  const clickbtn = () => {
    setdec(true);
  };
  const clickbtnn = () => {
    setdec(false);
    setdec1(false);
    setdec2(false);
    setdec3(false);
    };
  
  return (
    <div style={{ boxShadow: "none" }}>
      <Header checkList="true" />
      <Container>
        <div onClick={showsearch} className="searchbar1" style={{ width: "110%", marginLeft: "-11.5%" }}>
          <div className="Sec" style={{ display: "flex", width: "100%" }}>
            <img src={searchbar} className="search"style={{ opacity: opac, position: "relative", marginTop: "0%" }}/>
            <input type="search" placeholder="Search"style={{ width: "100%", height: "46px", paddingLeft: "38px" }} className="rec-sea"onClick={showicon}/>
            <div className="bog" style={{marginLeft:"2rem"}}>
              <Link to="/CheckList1">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={off}  className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link to="/CheckList8"style={{ textDecoration: "none", ListStyle: "none" }} >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-2rem"}}>
                  <img src={off1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-0.5rem"}}/>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link to="/CheckList14"style={{ textDecoration: "none", ListStyle: "none" }}>
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link to="#"style={{ textDecoration: "none", ListStyle: "none" }}>
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-1.5rem"}} />
                </div>
              </Link>
            </div>
          </div>
        </div>
        <div className="timeoff-center">
          <div className="timeoff-center-1" style={{ marginLeft: "-20%" }}>
            <Link  to="/CheckList20"style={{listStyle: "none",textDecoration: "none",backgroundColor: "#ffffff",}} >
              <div className="checklist_head_main" style={{ backgroundColor: "#EEEEEE", borderRadius: "5px", border: "none", width: "220px",fontFamily: "Gorditas", boxShadow: "none",}}>
                <p style={{fontSize: "16px", fontWeight: "600", marginTop: "-0.8%",paddingTop: "5%",color: "#E0791B", fontFamily: "Gorditas", letterSpacing: "0.2px",}}>
                  ONBOARDING
                </p>
              </div>
            </Link>
            <Link to="#" style={{listStyle: "none", textDecoration: "none", marginLeft: "5%",}}>
              <div className="checklist_head_main"style={{background: "#EEEEEE",color: "#ffffff",borderRadius: "5px",border: "none",width: "220px",boxShadow: "none",fontFamily: "Gorditas",}}>
                <p style={{ color: "#003666",fontSize: "16px",fontWeight: "600", marginTop: "4.5%%",paddingTop: "5%",fontFamily: "Gorditas", letterSpacing: "0.2px",}}>
                  OFFBOARDING
                </p>
              </div>
            </Link>
            <div className="newG"style={{ marginLeft: "3%", width: "13rem", marginTop: "2%" }}>
                <div div className="user-job">
                  <div>
                    <img src={Maskjob4} style={{ marginLeft: "15px", marginTop: "10px" }}/>
                  </div>
                  <div className="post">
                    <button style={{ border: "0px", backgroundColor: "white" }} className="post1" onClick={clicknew}>
                      NEW TEMPLATE
                    </button>
                  </div>
                </div>
            </div>
          </div>
        </div>
        <div className="checklist__20" style={{marginTop:'3%'}}>
          <div className="checklist__20_1">
            <div className="checklist__20_2">
              <div className="checklist__20_3" style={{marginTop:'7%'}}>
              <Link to="/CheckList28" style={{textDecoration:"none"}}>
                <p>OFFboarding Templates</p>
              </Link>
              </div>
              <div className="checklist__20_4" style={{marginTop:'5%'}}>
                <p>Work</p>
              </div>
              <div className="checklist__20_5" style={{marginBottom:'5%',marginTop:'5%'}}>
                  <div className="checklist__20_btn">
                    <p style={{ paddingTop: "8px", paddingLeft: "5px",paddingRight: "5px",cursor:"pointer" }} onClick={clickbtn}>
                      Edit
                    </p>
                  </div>
                  <div className="checklist__20_btn" style={{width:'5rem',cursor:"pointer"}} onClick={clickonDul}>
                    <p style={{paddingTop: "8px",paddingLeft: "5px",paddingRight: "5px",}}>
                      Duplicate
                    </p>
                  </div>
                  <div className="checklist__20_btn">
                    <p style={{paddingTop: "8px",paddingLeft: "5px",paddingRight: "5px",cursor:"pointer"}} onClick={clickdel}>
                      Delete
                    </p>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    {dec ? (
       <div id="Edit" className="checklist-back" style={{position:"relative", marginTop:"-30rem"}}>
       <div className="checklist__prepare" style={{position:"absolute", marginTop:"10rem",}}>
         <div className="checklist__head"style={{ alignItems: "center",justifyContent: "center",textAlign: "center", }}>
           <p style={{ fontSize: "20px" }}>Edit Template</p>
         </div>
         <div className="checklist_line" style={{ marginTop: "-1%" }}></div>
         <div style={{ marginLeft: "4%",display: "flex",flexDirection: "row", marginTop: "2%", }}>
           <div class="form-group" style={{ display: "flex", flexDirection: "column", width: "100%",marginLeft: "1.5%",}}>
             <div style={{ display: "flex" }}>
               <label for="exampleInputEmail1" className="basi-jobtitle">
                 Template Name
               </label>
               <span className="required-sym" style={{ marginTop: "1%", marginLeft: "0.5%" }}></span>
             </div>
             <input type="text"class="form-control"id="exampleInputEmail1" aria-describedby="emailHelp"placeholder="Onboarding"
               className="bas-form-enter-1" style={{marginTop: "1%", paddingLeft: "1%",width: "95%", opacity: "10", borderRadius: "5px",
                 border: "1px solid #EEEEEE",background: "#FAFAFA", }} name="name"/>
           </div>
         </div>
         <div style={{marginLeft: "4%", display: "flex", flexDirection: "row", marginTop: "-2%",}}>
           <div class="form-group"style={{ display: "flex", flexDirection: "column",width: "100%", marginLeft: "1.5%",}}>
             <div style={{ display: "flex" }}>
               <label for="exampleInputEmail1" className="basi-jobtitle">
                 Description
               </label>
             </div>
             <input type="text" class="form-control" id="exampleInputEmail1"aria-describedby="emailHelp" className="bas-form-enter-1"
               style={{ marginTop: "3%", paddingLeft: "1%", width: "95%",height:"6rem",opacity: "10", borderRadius: "5px", border: "1px solid #EEEEEE", background: "#FAFAFA", }} name="name" />
           </div>
         </div>
         <div className="testing-btn"style={{marginLeft: "0%", marginBottom: "3%", marginTop: "-1%", marginLeft: "22%",}} >
             <button className="testing-button" onClick={clickbtnn}>Save</button>
             <button className="testing-button"onClick={clickbtnn}> Cancel </button>
         </div>
       </div>
     </div>) : null
    }
    {dec1 ? (
       <div id="Edit" className="checklist-back" style={{position:"relative", marginTop:"-30rem"}}>
       <div className="checklist__prepare" style={{position:"absolute", marginTop:"10rem",}}>
         <div className="checklist__head"style={{ alignItems: "center",justifyContent: "center",textAlign: "center", }}>
           <p style={{ fontSize: "20px" }}>Duplicate Template</p>
         </div>
         <div className="checklist_line" style={{ marginTop: "-1%" }}></div>
         <div style={{ marginLeft: "4%",display: "flex",flexDirection: "row", marginTop: "2%", }}>
           <div class="form-group" style={{ display: "flex", flexDirection: "column", width: "100%",marginLeft: "1.5%",}}>
             <div style={{ display: "flex" }}>
               <label for="exampleInputEmail1" className="basi-jobtitle">
                 Template Name
               </label>
               <span className="required-sym" style={{ marginTop: "1%", marginLeft: "0.5%" }}></span>
             </div>
             <input type="text"class="form-control"id="exampleInputEmail1" aria-describedby="emailHelp"placeholder="Onboarding"
               className="bas-form-enter-1" style={{marginTop: "1%", paddingLeft: "1%",width: "95%", opacity: "10", borderRadius: "5px",
                 border: "1px solid #EEEEEE",background: "#FAFAFA", }} name="name"/>
           </div>
         </div>
         <div style={{marginLeft: "4%", display: "flex", flexDirection: "row", marginTop: "-2%",}}>
           <div class="form-group"style={{ display: "flex", flexDirection: "column",width: "100%", marginLeft: "1.5%",}}>
             <div style={{ display: "flex" }}>
               <label for="exampleInputEmail1" className="basi-jobtitle">
                 Description
               </label>
             </div>
             <input type="text" class="form-control" id="exampleInputEmail1"aria-describedby="emailHelp" className="bas-form-enter-1"
               style={{ marginTop: "3%", paddingLeft: "1%", width: "95%",height:"6rem",opacity: "10", borderRadius: "5px", border: "1px solid #EEEEEE", background: "#FAFAFA", }} name="name" />
           </div>
         </div>
         <div className="testing-btn"style={{marginLeft: "0%", marginBottom: "3%", marginTop: "-1%", marginLeft: "22%",}} >
             <button className="testing-button" onClick={clickbtnn}>Save</button>
             <button className="testing-button"onClick={clickbtnn}> Cancel </button>
         </div>
       </div>
     </div>) : null
    }
    {dec2 ? (
       <div id="Edit" className="checklist-back" style={{position:"relative", marginTop:"-30rem"}}>
       <div className="checklist__prepare" style={{position:"absolute", marginTop:"10rem",}}>
         <div className="checklist__head"style={{ alignItems: "center",justifyContent: "center",textAlign: "center", }}>
           <p style={{ fontSize: "20px" }}>New Template</p>
         </div>
         <div className="checklist_line" style={{ marginTop: "-1%" }}></div>
         <div style={{ marginLeft: "4%",display: "flex",flexDirection: "row", marginTop: "2%", }}>
           <div class="form-group" style={{ display: "flex", flexDirection: "column", width: "100%",marginLeft: "1.5%",}}>
             <div style={{ display: "flex" }}>
               <label for="exampleInputEmail1" className="basi-jobtitle">
                 Template Name
               </label>
               <span className="required-sym" style={{ marginTop: "1%", marginLeft: "0.5%" }}></span>
             </div>
             <input type="text"class="form-control"id="exampleInputEmail1" aria-describedby="emailHelp"placeholder="Onboarding"
               className="bas-form-enter-1" style={{marginTop: "1%", paddingLeft: "1%",width: "95%", opacity: "10", borderRadius: "5px",
                 border: "1px solid #EEEEEE",background: "#FAFAFA", }} name="name"/>
           </div>
         </div>
         <div style={{marginLeft: "4%", display: "flex", flexDirection: "row", marginTop: "-2%",}}>
           <div class="form-group"style={{ display: "flex", flexDirection: "column",width: "100%", marginLeft: "1.5%",}}>
             <div style={{ display: "flex" }}>
               <label for="exampleInputEmail1" className="basi-jobtitle">
                 Description
               </label>
             </div>
             <input type="text" class="form-control" id="exampleInputEmail1"aria-describedby="emailHelp" className="bas-form-enter-1"
               style={{ marginTop: "3%", paddingLeft: "1%", width: "95%",height:"6rem",opacity: "10", borderRadius: "5px", border: "1px solid #EEEEEE", background: "#FAFAFA", }} name="name" />
           </div>
         </div>
         <div className="testing-btn"style={{marginLeft: "0%", marginBottom: "3%", marginTop: "-1%", marginLeft: "22%",}} >
             <button className="testing-button" onClick={clickbtnn}>Save</button>
             <button className="testing-button"onClick={clickbtnn}> Cancel </button>
         </div>
       </div>
     </div>) : null
    }
     {dec3 ? (
        <div className="upload-back" style={{position:"relative", marginTop:"-30rem",height:"100vh"}}>
        <div className="holiday_main"style={{position:"absolute", alignItems: "center",justifyContent: "center",textAlign: "center", marginTop: "17%",marginLeft: "30%",}}>
          <div className="holiday_head">
            <p>Delete Task</p>
            <div className="holiday_line"style={{ width: "90%", marginLeft: "5%" }}></div>
          </div>
          <div className="testing-btn" style={{ marginLeft: "0%", marginBottom: "5%", marginTop: "5%" }}>
              <button className="testing-button"onClick={clickbtnn}>Confirm</button>
              <button className="testing-button"onClick={clickbtnn}> Cancel </button>
          </div>
        </div>
      </div>
     ): null }
    </div>
  );
}
export default CheckList20;