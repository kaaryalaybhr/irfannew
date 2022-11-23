import React,{useState} from 'react'
import {Container,Row,Col} from 'react-bootstrap'
import Form from 'react-bootstrap/Form'
import jobs from './images/jobs.png'
import candidate from './images/candidate.png'
import { Link } from 'react-router-dom';
import setting from './images/settings 3.png'
import  searchbar  from './images/search_black_24dp 1.png';
import Dropdown from 'react-bootstrap/Dropdown'
import Recruitdetails from './Recruitdetails'
import TimezoneSelect from "react-timezone-select";
import jobicon from './images/Mask group.png'
import Header from './Header'
import Recruitcontent from "./Recruitcontent";
import RecrutimentPos from './RecrutimentPos'
import arrow from './images/arrow.png'
import arrow1 from './images/arrow1.png'
import b from './images/B.png'
import i from './images/I.png'

import u from './images/U.png'
import mask1 from './images/Mask group-1.png'
import mask2 from "./images/Mask group-2.png";
import mask3 from "./images/Mask group-3.png";
import Button from 'react-bootstrap/Button';
import mask4 from './images/Group 2394-1.png'
import mask5 from './images/Group 2395-2.png'
import mask6 from "./images/Mask group-link.png";
import group1 from './images/Group.png'
import Maskjob4 from './images/Mask group--1.png'
import './Recruitment1.css';
import DropdownMultiselect from "react-multiselect-dropdown-bootstrap";
import All from './shared/All'
import RichTextEditor from './shared/RichTextEditor'
import MultiSelect from "react-multiple-select-dropdown-lite";
import "react-multiple-select-dropdown-lite/dist/index.css";
function Recruitment1() {
  const [selectedTimezone, setSelectedTimezone] = useState({});

   const [dropdwondata,setdropdowndata] = useState({})
   const [sdate, setDate] = useState();
   const [textlist,settext] = useState([]);
   const [show,setshow] = useState(true);
   const [pixel,setpixel] = useState("1.5rem");
   const changepixel = () => {
          show ? setpixel("1rem") : setshow(false);
   }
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
               document.getElementById("freeform").value +=  li.innerText;
          }
         
          
        }
   }
   const options = [
     { label: "Grapes 🍇", value: "grapes" },
     { label: "Mango 🥭", value: "mango" },
     { label: "Strawberry 🍓", value: "strawberry", disabled: true },
   ];
   const changeStyles = (e) => {
     if (e.target.id == "bold") {
       var k = document.getElementById("freeform");
       if (k.style.fontWeight == "bold")
       {
       
       k.style.fontWeight = "none";
       console.log(k.style.fontWeight); 
       }
       else {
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
         
     const details = [
       {
         id: 1,
         name: "John Doe",
         role: "Developer",
         candidates: "4 candidates",
       },
       {
         id: 2,
         name: "VicWayne",
         role: "Developer",
         candidates: "4 candidates",
       },
       {
         id: 3,
         name: "Jane Doe",
         role: "Developer",
         candidates: "4 candidates",
       },
       {
         id: 3,
         name: "Jane Doe",
         role: "Developer",
         candidates: "4 candidates",
       },
     ];
      const [value, setValue] = useState("");
      const getValue = (value) => {
        setValue(value);
      };
     const [back,setback] = useState("none");
     const [dec,setdec] = useState(false);
      const clickbtn = () => {
        setdec(true);
        setback("blur(8px)");
      };
        const clickbtnn = () => {
        setdec(false);
          setback("none");
        };
     const [data, setdata] = useState(true);
     const [opac,setopac] = useState('10');
      
    const showsearch = () => {
        setopac('0.1')
    }
     const showicon = (e) => {
       
          
          if(data)
          { 
            setdata(false);
            
        }
          else
          { 
            setdata(true);
            setopac('10');
          }
     }
 const [data5, setdata5] = useState("Department");
 const [data6, setdata6] = useState("All Employement");
 const [data1, setdata1] = useState("Office");
 const [data7, setdata7] = useState("Quantity");
 const [data2, setdata2] = useState("Salary Range");
 const [data3, setdata3] = useState("Hiring Manager");
 const [data4, setdata4] = useState("Notice Period");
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
  return (
    <div>
      
      <div style={{ filter: back }}>
        <Header />
        <div
          onClick={showsearch}
          className="searchbar1"
          style={{ width: "100%", marginLeft: "-1.5%" }}
        >
          <div className="Sec" style={{ display: "flex", width: "100%" }}>
            <img
              src={searchbar}
              className="search"
              style={{ opacity: opac, position: "relative" }}
            />

            <input
              type="search"
              placeholder="Search"
              style={{ width: "60%", paddingLeft: "40px" }}
              className="rec-sea"
              onClick={showicon}
              autoComplete="current-password"
            />
            <div className="bog">
              <Link>
                <div>
                  <img src={jobs} className="bog-icon" />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link to="/Candidate">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={candidate} className="bog-icon-1" />
                  <p
                    style={{
                      fontSize: "9px",
                      marginLeft: "8%",
                      color: "#003666",
                      textDecoration: "none",
                    }}
                  >
                    candidate
                  </p>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link to="/Hire">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={setting} className="bog-icon-2" />
                  <p
                    style={{
                      fontSize: "9px",
                      marginLeft: "18%",
                      color: "#003666",
                      textDecoration: "none",
                    }}
                  >
                    settings
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
        <Container>
          <Row>
            <Col></Col>
          </Row>
          <div
            style={{ display: "flex", flexDirection: "row", width: "100%" }}
            className="rec-sel"
          >
            <div
              className="rec-drop"
              style={{ marginLeft: "0%", position: "relative", left: "0%" }}
            >
              <Dropdown>
                <Dropdown.Toggle
                  variant="success"
                  id="dropdown-basic"
                  className="dropdown__status"
                  style={{ marginLeft: "-3%", marginTop: "7%" }}
                >
                  All Employment
                </Dropdown.Toggle>

                <Dropdown.Menu style={{ marginLeft: "10.5rem" }}>
                  <Dropdown.Item href="#/action-1">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-3">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div
              className="rec-drop"
              style={{ marginLeft: "7%", position: "relative" }}
            >
              <Dropdown>
                <Dropdown.Toggle
                  variant="success"
                  id="dropdown-basic"
                  className="dropdown__status"
                  style={{ marginLeft: "0%", marginTop: "7%" }}
                >
                  All Department
                </Dropdown.Toggle>

                <Dropdown.Menu style={{ marginLeft: "10.2rem" }}>
                  <Dropdown.Item href="#/action-1">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-3">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div
              className="rec-drop"
              style={{ marginLeft: "7%", position: "relative" }}
            >
              <Dropdown>
                <Dropdown.Toggle
                  variant="success"
                  id="dropdown-basic"
                  className="dropdown__status"
                  style={{
                    marginLeft: "-3%",
                    marginTop: "12%",
                  }}
                >
                  All Office
                </Dropdown.Toggle>

                <Dropdown.Menu style={{ marginLeft: "6.5rem" }}>
                  <Dropdown.Item href="#/action-1">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-3">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div
              className="rec-drop"
              style={{ marginLeft: "7%", position: "relative", left: "0%" }}
            >
              <Dropdown>
                <Dropdown.Toggle
                  variant="success"
                  id="dropdown-basic"
                  className="dropdown__status"
                  style={{ marginLeft: "-3%", marginTop: "12%" }}
                >
                  All Status
                </Dropdown.Toggle>

                <Dropdown.Menu style={{ marginLeft: "7rem" }}>
                  <Dropdown.Item href="#/action-1">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-3">
                    {" "}
                    <div style={{ display: "flex" }}>
                      <input
                        type="checkbox"
                        id="vehicle2"
                        name="vehicle2"
                        value="Car"
                      />
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Action
                      </h6>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div className="new-jab" onClick={clickbtn}>
              <div div className="user-job">
                <div>
                  {" "}
                  <img
                    src={Maskjob4}
                    style={{ marginLeft: "15px", marginTop: "10px" }}
                  />
                </div>
                <div className="post">
                  <p>NEW JOB POST</p>
                </div>
              </div>
            </div>
          </div>
          <div style={{ marginLeft: "13%" }}>
            <div>
              {details.map((user) => (
                <Link
                  to="/Recrutimentmain"
                  style={{
                    textDecoration: "none",
                    listStyle: "none",
                    Color: "#003666",
                  }}
                >
                  <div className="detail-rec">
                    {user.name}
                    <p className="detail-1">{user.role}</p>
                    <p className="detail-2">{user.candidates}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </div>
      {dec ? (
        <div className="cre" id="new--job">
          <div className="create-mai">
            <div className="create-1">
              <div className=" text-center cre-title">
                <h3>Create New Job</h3>
                <div className="cre-line"></div>
              </div>
              <div className="create-content">
                <div className="create-circle">
                  <div className="create-arrow">
                    <img src={arrow} className="arrow-logo" />
                  </div>
                </div>
                <div>
                  <p className="create-txt">JOB INFO</p>
                </div>
                <div className="create-txt-logo">
                  <img src={arrow1} />
                </div>
                <div>
                  <h3 className="cre-hiring">HIRING TEAM & WORKFLOW</h3>
                </div>
              </div>
            </div>
            <div className="form-create">
              <form>
                <div
                  class="form-group"
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="jobtitle">
                      Job Title
                    </label>
                    <span className="required-sym"></span>
                  </div>
                  <input
                    type="email"
                    class="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Job Title"
                    className="for-enter-1"
                    style={{
                      outline: "none",
                      borderColor: "white",
                      paddingLeft: "1%",
                    }}
                  />
                </div>
                <div>
                  <div
                    class="form-group"
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex" }}>
                        <label for="exampleInputEmail1" className="jobtitle">
                          Employement Type
                        </label>
                        <span className="required-sym"></span>
                      </div>
                      <div className="dropdown---1" style={{ width: "100%" }}>
                        <Dropdown
                          className="rec-down-1"
                          style={{ border: "none", outline: "none" }}
                        >
                          <Dropdown.Toggle
                            style={{
                              position: "relative",
                              backgroundColor: " #FAFAFA",
                              color: "black",
                              top: "1%",
                              border: "none",
                              width: "80%",
                              fontSize: "14px",
                              opacity: "0.5",
                            }}
                            id="dropdown-basic"
                            className="rec-tog"
                          >
                            {data5}
                          </Dropdown.Toggle>

                          <Dropdown.Menu
                            style={{ color: "black", marginLeft: "12rem" }}
                          >
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-1"
                              style={{ color: "black" }}
                              onClick={() => setdata5("Contractor")}
                            >
                              Contractor
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-2"
                              onClick={() => setdata5(" Freelancer")}
                              style={{ color: "black" }}
                            >
                              Freelancer
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-3"
                              style={{ color: "black" }}
                              onClick={() => setdata5("Intern")}
                            >
                              Intern
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex" }}>
                        <label for="exampleInputEmail1" className="jobtitle">
                          Department
                        </label>
                        <span className="required-sym"></span>
                      </div>
                      <div className="dropdown---1" style={{ width: "100%" }}>
                        <Dropdown
                          className="rec-down-1"
                          style={{ border: "none", outline: "none" }}
                        >
                          <Dropdown.Toggle
                            style={{
                              backgroundColor: " #FAFAFA",
                              color: "black",
                              border: "none",
                              width: "80%",
                              fontSize: "14px",
                              opacity: "0.5",
                            }}
                            id="dropdown-basic"
                            className="rec-tog"
                          >
                            {data6}
                          </Dropdown.Toggle>

                          <Dropdown.Menu
                            style={{ color: "black", marginLeft: "12rem" }}
                          >
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-1"
                              style={{ color: "black" }}
                              onClick={() => setdata6("Admin")}
                            >
                              Admin
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-2"
                              style={{ color: "black" }}
                              onClick={() => setdata6("Account Team")}
                            >
                              Account Team
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-3"
                              style={{ color: "black" }}
                              onClick={() => setdata6("Designer")}
                            >
                              Designer
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex" }}>
                        <label for="exampleInputEmail1" className="jobtitle">
                          Office
                        </label>
                        <span className="required-sym"></span>
                      </div>
                      <div className="dropdown---1" style={{ width: "100%" }}>
                        <Dropdown
                          className="rec-down-1"
                          style={{ border: "none", outline: "none" }}
                        >
                          <Dropdown.Toggle
                            style={{
                              backgroundColor: " #FAFAFA",
                              color: "black",
                              border: "none",
                              width: "82%",
                              fontSize: "14px",
                              opacity: "0.5",
                            }}
                            id="dropdown-basic"
                            className="rec-tog"
                          >
                            {data1}
                          </Dropdown.Toggle>

                          <Dropdown.Menu
                            style={{ color: "black", marginLeft: "12.5rem" }}
                          >
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-1"
                              style={{ color: "black" }}
                              onClick={() => setdata1("Beyond Human Resoruce")}
                            >
                              Beyond Human Resoruce
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div
                    class="form-group"
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex" }}>
                        <label for="exampleInputEmail1" className="jobtitle">
                          Quantity
                        </label>
                        <span className="required-sym"></span>
                      </div>
                      <div className="dropdown---1" style={{ width: "100%" }}>
                        <Dropdown
                          className="rec-down-1"
                          style={{ border: "none", outline: "none" }}
                        >
                          <Dropdown.Toggle
                            style={{
                              backgroundColor: " #FAFAFA",
                              color: "black",
                              border: "none",
                              width: "80%",
                              fontSize: "14px",
                              opacity: "0.5",
                            }}
                            id="dropdown-basic"
                            className="rec-tog"
                          >
                            {data7}
                          </Dropdown.Toggle>

                          <Dropdown.Menu
                            style={{ color: "black", marginLeft: "12rem" }}
                          >
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-1"
                              style={{ color: "black" }}
                              onClick={() => setdata7("1")}
                            >
                              1
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-2"
                              style={{ color: "black" }}
                              onClick={() => setdata7("2")}
                            >
                              2
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-3"
                              style={{ color: "black" }}
                              onClick={() => setdata7("3")}
                            >
                              3
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div
                        style={{
                          display: "flex",
                          position: "relative",

                          width: "100%",
                          fontSize: "14px",
                          opacity: "0.5",
                        }}
                      >
                        <label for="exampleInputEmail1" className="jobtitle">
                          Expected Closing Date
                        </label>
                        <span className="required-sym"></span>
                      </div>
                      <div
                        className="dropdown---1"
                        style={{ display: "flex", width: "250px" }}
                      >
                        <input
                          type="date"
                          onChange={(e) => setDate(e.target.value)}
                          style={{
                            width: "80%",
                            fontSize: "14px",
                            opacity: "0.5",
                          }}
                          className="rec-tog-date"
                        />
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex" }}>
                        <label for="exampleInputEmail1" className="jobtitle">
                          Salary Range
                        </label>
                        <span className="required-sym"></span>
                      </div>
                      <div className="dropdown---1" style={{ width: "100%" }}>
                        <Dropdown
                          className="rec-down-1"
                          style={{ border: "none", outline: "none" }}
                        >
                          <Dropdown.Toggle
                            style={{
                              backgroundColor: " #FAFAFA",
                              color: "black",
                              border: "none",
                              width: "82%",
                              fontSize: "14px",
                              opacity: "0.5",
                            }}
                            id="dropdown-basic"
                            className="rec-tog"
                          >
                            {data2}
                          </Dropdown.Toggle>

                          <Dropdown.Menu
                            style={{ color: "black", marginLeft: "12rem" }}
                          >
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-1"
                              style={{ color: "black" }}
                              onClick={() => setdata2("10k to 20k")}
                            >
                              10k to 20k
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-2"
                              style={{ color: "black" }}
                              onClick={() => setdata2("20k to 40k")}
                            >
                              20k to 40k
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-3"
                              style={{ color: "black" }}
                              onClick={() => setdata2("40k to 1lac")}
                            >
                              40k to 1lac
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div
                    class="form-group"
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", width: "70%" }}>
                        <label for="exampleInputEmail1" className="jobtitle">
                          Hiring Manager
                        </label>
                        <span className="required-sym"></span>
                      </div>
                      <div
                        className="dropdown---1"
                        style={{ width: "100%", marginTop: "1%" }}
                      >
                        <Dropdown
                          className="rec-down-2"
                          style={{ border: "none", outline: "none" }}
                        >
                          <Dropdown.Toggle
                            style={{
                              backgroundColor: " #FAFAFA",
                              color: "black",
                              border: "none",
                              width: "87.5%",
                              fontSize: "14px",
                              opacity: "0.5",
                            }}
                            id="dropdown-basic"
                            className="rec-tog"
                          >
                            {data3}
                          </Dropdown.Toggle>

                          <Dropdown.Menu
                            style={{ color: "black", marginLeft: "31rem" }}
                          >
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-1"
                              style={{ color: "black" }}
                              onClick={() => setdata3("Action")}
                            >
                              Action
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-2"
                              style={{ color: "black" }}
                              onClick={() => setdata3("Another action")}
                            >
                              Another action
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-3"
                              style={{ color: "black" }}
                              onClick={() => setdata3("Something else")}
                            >
                              Something else
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex" }}>
                        <label for="exampleInputEmail1" className="jobtitle">
                          Notice Period
                        </label>
                        <span className="required-sym"></span>
                      </div>
                      <div className="dropdown---1">
                        <Dropdown
                          className="rec-down-1"
                          style={{ border: "none", outline: "none" }}
                        >
                          <Dropdown.Toggle
                            style={{
                              backgroundColor: " #FAFAFA",
                              color: "black",
                              border: "none",
                              width: "82%",
                              fontSize: "14px",
                              opacity: "0.5",
                            }}
                            id="dropdown-basic"
                            className="rec-tog"
                          >
                            {data4}
                          </Dropdown.Toggle>

                          <Dropdown.Menu
                            style={{ color: "black", marginLeft: "12rem" }}
                          >
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-1"
                              style={{ color: "black" }}
                              onClick={() => setdata4("15 days")}
                            >
                              15 days
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-2"
                              style={{ color: "black" }}
                              onClick={() => setdata4("30 days")}
                            >
                              30 days
                            </Dropdown.Item>
                            <Dropdown.Item
                              className="recruit__dropdown"
                              href="#/action-3"
                              style={{ color: "black" }}
                              onClick={() => setdata4("90 days")}
                            >
                              90 days
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div style={{ display: "flex", width: "auto" }}>
                    <label for="exampleInputEmail1" className="jabtitle">
                      Description
                    </label>
                    <span className="required-sym"></span>
                  </div>
                  <div
                    className="descrip"
                    style={{
                      display: "flex",
                      flexDirection: "row",
                    }}
                  >
                    <div
                      className="descrip-icon"
                      style={{ display: "flex", flexDirection: "row" }}
                    >
                      <img
                        src={b}
                        className="descrip-icon-1 bold"
                        id="bold"
                        onClick={changeStyles}
                      />
                      <img
                        src={i}
                        className="descrip-icon-1 italic"
                        id="italic"
                        onClick={changeStyles}
                      />
                      <img
                        src={u}
                        className="descrip-icon-1 underline"
                        id="underline"
                        onClick={changeStyles}
                      />
                      <div className="vc"></div>
                      <img
                        src={mask1}
                        className="descrip-icon-1"
                        id="dotted-list"
                        onClick={changetextstyle}
                      />
                      <img src={mask2} className="descrip-icon-1" />
                      <img src={mask3} className="descrip-icon-1" />
                      <img src={mask4} className="descrip-icon-1" />
                      <img src={mask5} className="descrip-icon-1" />
                      <img src={mask6} className="descrip-icon-1" />
                    </div>
                    <div className="up1" style={{ display: "flex" }}>
                      <img
                        src={group1}
                        className="des-icon-1"
                        style={{ height: "20px", width: "20px" }}
                      />
                      <p className="up-txt" style={{ marginLeft: "3px" }}>
                        Upload
                      </p>
                    </div>
                  </div>
                  <div className="txt-data">
                    <textarea
                      id="freeform"
                      name="freeform"
                      className="txt-upload"
                    ></textarea>
                  </div>
                </div>
              </form>

              <div
                className="but-section"
                style={{ display: "flex", marginBottom: "5%" }}
              >
                <Link
                  to="/Publish"
                  style={{ marginTop: "4%", marginLeft: "-0.5%" }}
                >
                  <button
                    className="button--1"
                    style={{ color: "white", marginTop: "10%", width: "100%" }}
                  >
                    <span>Published</span>
                  </button>
                </Link>
                <Link
                  to="/Publish"
                  style={{ marginTop: "3.2%", marginLeft: "3%" }}
                >
                  <button
                    onClick={clickbtnn}
                    className="button--1"
                    style={{
                      color: "white",
                      marginTop: "13%",
                      width: "max-content",
                    }}
                  >
                    <span>Internal Use</span>
                  </button>
                </Link>
                <Link
                  to="/Recrutiment"
                  style={{ marginTop: "4%", marginLeft: "3%" }}
                >
                  <button
                    onClick={clickbtnn}
                    className="button--1"
                    style={{ color: "white", marginTop: "13%", width: "100%" }}
                  >
                    <span>Closed</span>
                  </button>
                </Link>
                <Link
                  to="/Publish"
                  style={{ marginTop: "2.5%", marginLeft: "3%" }}
                >
                  <button
                    className="button--1"
                    style={{
                      color: "white",
                      marginTop: "13%",
                      width: "max-content",
                    }}
                  >
                    <span>Save and Continue</span>
                  </button>
                </Link>
                <Link
                  to="/Recrutiment"
                  style={{
                    textDecoration: "none",
                    color: "white",
                    marginTop: "4%",
                  }}
                >
                  <button
                    onClick={clickbtnn}
                    className="button--1"
                    style={{
                      color: "white",
                      marginTop: "13%",
                      width: "100%",
                      marginLeft: "18%",
                    }}
                  >
                    Cancel
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {/* <MultiSelect
        options={options}
        value={options}
        
        labelledBy="Select"
      /> */}
      {/* <MultiSelect
        onChange={handleOnchange}
        options={options}
      /> */}
      {/* <RichTextEditor initialValue="" getValue={getValue} /> */}
    </div>
  );
}

export default Recruitment1