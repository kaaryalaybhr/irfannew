import React, { useState } from "react";
import jobs from "./images/jobs.png";
import './Emailtem.css';
import { Link } from "react-router-dom";
import RichTextEditor from "./shared/RichTextEditor";
import group1 from "./images/Group.png";


function NewEmail() {
     const [back, setback] = useState("none");
     const [dec, setdec] = useState(false);
     const clickbtn = () => {
       setdec(true);
       setback("blur(8px)");
     };
     const showdata = () => {
 

    };
    
     const clickbtnn = () => {
       setdec(false);
       setback("none");
     };
     const [moveto, setmoveto] = useState(false);
  const [moveto1, setmoveto1] = useState(false);
  const [moveto2, setmoveto2] = useState(false);
     const [data, setdata] = useState(true);
     const [opac, setopac] = useState("10");
     const getValue = (value) => {
      setValue(value);
    };
    const [value, setValue] = useState("");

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
  const [sdate, setDate] = useState();
  const [textlist, settext] = useState([]);
  const changetextstyle = (e) => {
    console.log(e.target.id);
    if (e.target.id == "dotted-list") {
      let k = document.getElementById("freeform").value;
      console.log(document.getElementById("freeform").value);
      const myArray = document.getElementById("freeform").value.split(".");
      document.getElementById("freeform").value = myArray;
      let ul = document.createElement("ul");
      document.getElementById("freeform").value = "";
      for (let user of myArray) {
        let li = document.createElement("li");
        li.innerText = user;

        ul.appendChild(li);
        document.getElementById("freeform").value += li.innerText;
      }
    }
  };
  const changeStyles = (e) => {
    if (e.target.id == "bold") {
      var k = document.getElementById("freeform");
      if (k.style.fontWeight == "bold") {
        k.style.fontWeight = "none";
        console.log(k.style.fontWeight);
      } else {
        console.log("ues");
        k.style.fontWeight = e.target.id;
      }
    }
    if (e.target.id == "italic") {
      var k = document.getElementById("freeform");
      if (k.style.fontStyle == "italic") k.style.fontStyle = "none";
      else {
        console.log("ues");
        k.style.fontStyle = e.target.id;
      }
    }
    if (e.target.id == "underline") {
      var k = document.getElementById("freeform");
      if (k.style.textDecoration == "underline")
        k.style.textDecoration = "none";
      else {
        console.log("ues");
        k.style.textDecoration = e.target.id;
      }
    }
  };

  return (
    <div className="upload-back" style={{height:'max-content'}}>
      <div style={{ overflow: "hidden", zIndex: "1000" }}>
        <div
          style={{
            textAlign: "left",
            marginTop: "2rem",
            height: "58rem",
            marginBottom: "1rem",
            zIndex: "100000",
            background: "white",
          }}
          className="emaildiv"
        >
          <p
            className="email-p"
            style={{ marginLeft: "20rem", color: "#E0791B", fontSize: "20px" }}
          >
            NEW EMAIL TEMPLATE
          </p>
          <hr></hr>
          <p className="email-p">STAGE <span className="required-sym"></span></p>
          <input
            type="text"
            placeholder="Select Stage"
            className="email-input"
          />
          <p className="email-p" style={{ marginTop: "3%" }}>
            EMIAL TEMPLATE <span className="required-sym"></span>
          </p>
          <input type="email" placeholder="Name" className="email-input" />
          <p className="email-p" style={{ marginTop: "3%" }}>
            SUBJECT <span className="required-sym"></span>
          </p>
          <input type="text" placeholder="Subject" className="email-input" />{" "}
          <div
                      className="upload-file"
                      style={{ width: "0rem", marginLeft: "65%",zIndex:10}}
                    >
                    <label
                        id="freeform"
                        name="freeform"
                        for="file--input"
                        style={{ marginLeft: "-0%" ,cursor:"pointer",backgroundColor:"yellow",width:"5rem"}}
                      >
                      <div
                          className="s5"
                          style={{ display: "flex", width: "7rem" , backgroundColor:"yellow", position:"relative", zIndex:10}}
                        > 
                          <img
                            src={group1}
                            className="descrip-icon-142"
                            style={{ height: "15px", width: "13px",cursor:"pointer", marginTop:"1.7rem", marginLeft:"9.9rem" }}
                        
                          />
                          </div>
                        </label>

                      <input type="file" id="file--input" />
                    </div>
          <div
            className="txt-data"
            style={{marginTop : "-0.5rem", paddingBottom: "1.5rem" }}
          >
            <RichTextEditor initialValue="" getValue={getValue} />
          </div>
          <p className="email-p">PLACEHOLDERS *</p>
          <input
            type="text"
            placeholder="{{candidate_first_name}} {{candidate_last_name}} {{company_name}} {{job_title}}"
            className="email-input"
          />
           {moveto && moveto1 && moveto2 ? (
              <Link
              
                to="/Candidate"
                style={{ textDecoration: "none", color: "white" }}
              >
                <button
                  className="email-btn"
                  style={{ borderRadius: "10px",  marginLeft:"14rem", marginTop:"1.2rem" }}
                  onClick={showdata}
                >
                  Save and Contine
                </button>
              </Link>
            ) : (
              <Link
                onClick={() => {alert("Please Enter Valid Details")}}
                style={{
                  textDecoration: "none",
                  color: "white",
                 
                }}
              >
                <button
                  className="email-btn"
                  style={{ borderRadius: "10px", marginLeft:"14rem", marginTop:"1.2rem" }}
                  
                >
                  Save and Contine
                </button>
              </Link>
            )}
          <Link
            to="/EmailTemplate"
            style={{ textDecoration: "none", color: "white" }}
          >
            <button className="email-btn" style={{ marginLeft: "3%" }}>
              Cancel
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NewEmail;
