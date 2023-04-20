import React, { useEffect, useState, Container } from "react";
import { Row, Col } from "react-bootstrap";
import jobs from "./images/jobs.png";
import candidate from "./images/candidate.png";
import { Link } from "react-router-dom";
import setting from "./images/202.png";
import searchbar from "./images/search_black_24dp 1.png";
import Dropdown from "react-bootstrap/Dropdown";
import Header from "./Header";
import arrow from "./images/arrow.png";
import RichTextEditor from "./shared/RichTextEditor";
import arrow1 from "./images/arrow1.png";
import b from "./images/s.png";
import i from "./images/q.png";
import qq from "./images/aaaa.png";
import group1 from "./images/Group.png";
import Maskjob4 from "./images/Mask group--1.png";
import './Recrutmentmain.css';
import Drop from './drop';
import xz from "./images/image 126.png";
import { IconName } from "react-icons/fa";



function RecrutmentMain() {
  
  
   const initialValues = {
     name: "123",

     tag: "abcd",
   };
  const [name, setname] = useState("Vishal Kapoor");
  const [number, setnumber] = useState("989956727");
  const [email, setemail] = useState("VishalKapoor507@gmail");
  const [logindata, setlogindata] = useState(initialValues);
  const [profile, setprofile] = useState(true);
  const [evaluate, setevaluate] = useState(false);
  const [comment, setcomment] = useState(false);
  const [activity, setactivity] = useState(false);
  
  const [nameError, setnameError] = useState("");
  const [phoneError, setphoneError] = useState("");
  const [emailError, setemailError] = useState("");
  const [lastnameError, setlastnameError] = useState("");


  const errorshows = () => {};
  const handleChange = () => {
    if (logindata.name == "123") {
      setnameError("");
    } else {
      const userregex =
        /^[a-zA-Z0-9]([._ -](?![._ -])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;

      const regex = /[a-z0-9]+@[a-z]+\.[a-z]{2,3}/;
      const regexlastname =
        /^[a-zA-Z0-9]([._ -](?![._ -])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;
      const phoneregex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/;

      if (!userregex.test(logindata.name)) {
        setnameError("Please Enter valid Offer");
        setmoveto(false);
      } else {
        setnameError("");
        setmoveto(true);
      }
    }
    check()
  };

  useEffect(handleChange,[logindata]);
 
  const showdata = (e) => {};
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
  const [value, setValue] = useState("");
const[d, setd] = useState("Published")
  const [back, setback] = useState("none");
  const [dec, setdec] = useState(false);
  const clickbtn = () => {
    setdec(true);
    setback("blur(8px)");
  };
  const getValue = (value) => {
    setValue(value);
  };
  const clickbtnn = () => {
    setdec(false);
    setback("none");
  };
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
  const [data5, setdata5] = useState("Department");
  const [data6, setdata6] = useState("All Employement");
  const [data1, setdata1] = useState("Office");
  const [data7, setdata7] = useState("Quantity");
  const [data2, setdata2] = useState("Salary Range");
  const [data3, setdata3] = useState("Hiring Manager");
  const [data4, setdata4] = useState("Notice Period");
  const [moveto, setmoveto] = useState(false);
  const [moveto1, setmoveto1] = useState(false);
  const [moveto2, setmoveto2] = useState(false);
  const [moveto3, setmoveto3] = useState(false);
  const [moveto4, setmoveto4] = useState(false);
  const [moveto5, setmoveto5] = useState(false);

  const check = () => {
    if (
      data5 == "Department" ||
      data6 == "All Employement" ||
      data1 == "office" ||
      data7 == "Quality" ||
      data2 == "Salary Range" ||
      data3 == "Hiring Manager" ||
      data4 == "Notive Period"
    ) {
      setmoveto5(false);
    } else {
      setmoveto5(true);
    }
  };
  const storedata5 = (h) => {
    setdata5(h);
  };
  const storedata1 = (h) => {
    setdata1(h);
  };

  const storedata2 = (h) => {
    setdata2(h);
  };

  const storedata3 = (h) => {
    setdata3(h);
  };

  const storedata4 = (h) => {
    setdata4(h);
  };

  const storedata6 = (h) => {
    setdata6(h);
  };

  const storedata7 = (h) => {
    setdata7(h);
  };
  const dateToTime = (date) =>
    date.toLocaleString("en-US", {
      hour: "numeric",
      minute: "numeric",
    });

  const dateString = "2019-05-05T10:30:00Z";
  const userOffset = new Date().getTimezoneOffset() * 60 * 1000;
  const localDate = new Date(dateString);
  const utcDate = new Date(localDate.getTime() + userOffset);
  const [selected, setSelected] = useState("All Status");
  // drag and drop

  
  return (
    <div style={{ overflow: "hidden" }}>
      <div style={{ filter: back }}>
        <Header Recruitment="true" />
        <Row>
          <Col>
            <div onClick={showsearch} className="ma">
              <div className="block" style={{ display: "flex" }}>
                <img src={searchbar} className="se" style={{ opacity: opac }} />

                <input
                  type="search"
                  placeholder="Search"
                  style={{ width: "60%", paddingLeft: "50px" }}
                  className="rec-se"
                  onClick={showicon}
                />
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
        <div
          className="digital"
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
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
              <Link to="/Recrutimentmain1">
                <div>
                  <img src={xz} alt="as" className="NW1" />
                </div>
              </Link>
            </div>
          </div>
        </div>
        <div style={{marginBottom:"1rem"}}>
          <Drop />
        </div>
      </div>
    </div>
  );
}

export default RecrutmentMain;
