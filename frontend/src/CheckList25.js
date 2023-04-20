import React, { useState } from "react";
import { Container } from "react-bootstrap";
import "./CheckList20.css";
import Header from "./Header";
import airplane from "./images/onboard2.png";
import airplane1 from "./images/202.png";
import "./CheckList1.css";
import check from "./images/Mask_checklist.png";
import check1 from "./images/check.png";
import off from "./images/todo.png";
import settings from "./images/settings_checklist.png";
import mytimeoff from "./images/my timeoff (2).png";
import searchbar from "./images/search_black_24dp 1.png";
import { Link } from "react-router-dom";
import RichTextEditor from "./shared/RichTextEditor";
import circle from "./images/Ellipse 107.png";
import "./mysettings.css";
import Dropdown from "react-bootstrap/Dropdown";
import cloudtype from "./images/cloudtype.png";
import Maskjob4 from "./images/Mask group--1.png";
import off1 from "./images/offboard.png";
import edit from "./images/ed-1.png";
import delete1 from './images/delete.png'
import circle1 from "./images/Ellipse 109.png";
function CheckList25() {
  const [data, setdata] = useState(true);
  const [opac, setopac] = useState("10");
  const [pad, setpad] = useState("0%");
  const [changepad, setchange] = useState(true);
  const [checked1, setcheckded1] = useState(false);
  const [checked2, setcheckded2] = useState(false);
  const [checked3, setcheckded3] = useState(false);
  const [checked4, setcheckded4] = useState(false);
  const [checked5, setcheckded5] = useState(false);
  const [checked6, setcheckded6] = useState(false);
  const [dec,setdec]=useState(false)
  const [dec1,setdec1]=useState(false)
  const [dec2,setdec2]=useState(false)
  const [value, getValue] = useState("");

  const clickbtnnew = () => {
    setdec1(true);
  };
  const clickbtn = () => {
    setdec(true);
  };
  const clickdel = ()=>{
    setdec2(true);
  }
  const clickbtnn = () => {
    setdec(false);
    setdec1(false);
    setdec2(false);
    // setdec3(false);
    };
  const click = () => {
    {
      checked1 ? setcheckded1(false) : setcheckded1(true);
    }
  };

  const click1 = () => {
    {
      checked2 ? setcheckded2(false) : setcheckded2(true);
    }
  };
  const click2 = () => {
    {
      checked3 ? setcheckded3(false) : setcheckded3(true);
    }
  };
  const click3 = () => {
    {
      checked4 ? setcheckded4(false) : setcheckded4(true);
    }
  };
  const click4 = () => {
    {
      checked5 ? setcheckded5(false) : setcheckded5(true);
    }
  };
  const click5 = () => {
    {
      checked6 ? setcheckded6(false) : setcheckded6(true);
    }
  };

  const changepadding = () => {
    {
      changepad ? setpad("-3%") : setpad("0%");
    }
    setchange(false);
  };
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
  const date = new Date();
  const futureDate = date.getDate() + 3;
  date.setDate(futureDate);
  const defaultValue = date.toLocaleDateString("en-CA");
  const details = [
    {
      Holiday: "New Year's Day",
      Date: "01 Jan 2022",
      edit: edit,
    },
    {
      Holiday: "New Year's Day",
      Date: "01 Jan 2022",
      edit: edit,
    },
    {
      Holiday: "New Year's Day",
      Date: "01 Jan 2022",
      edit: edit,
    },
  ];
  return (
    <div style={{ boxShadow: "none" }}>
      <Header checkList="true" />
      <Container>
        <div
          onClick={showsearch}
          className="searchbar1"
          style={{ width: "110%", marginLeft: "-11.5%" }}
        >
          <div className="Sec" style={{ display: "flex", width: "100%" }}>
            <img
              src={searchbar}
              className="search"
              style={{ opacity: opac, position: "relative", marginTop: "0%" }}
            />

            <input
              type="search"
              placeholder="Search"
              style={{ width: "100%", height: "46px", paddingLeft: "38px" }}
              className="rec-sea"
              onClick={showicon}
            />
            <div className="bog" style={{marginLeft:"2rem"}}>
              <Link to="#">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={off}  className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="#"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-2rem"}}>
                  <img src={off1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-0.5rem"}}/>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="#"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="#"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-1.5rem"}} />
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="timeoff-center">
          <div className="timeoff-center-1" style={{ marginLeft: "-20%" }}>
            <Link
              to="/CheckList20"
              style={{
                listStyle: "none",
                textDecoration: "none",
                backgroundColor: "#ffffff",
              }}
            >
              <div
                className="checklist_head_main"
                style={{
                  backgroundColor: "#EEEEEE",
                  borderRadius: "5px",
                  border: "none",
                  width: "220px",
                  fontFamily: "Gorditas",
                  boxShadow: "none",
                }}
              >
                <p
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    marginTop: "-0.8%",
                    paddingTop: "5%",
                    color: "#003666",
                    fontFamily: "Gorditas",
                    letterSpacing: "0.2px",
                  }}
                >
                  ONBOARDING
                </p>
              </div>
            </Link>

            <Link
              to="/CheckList29"
              style={{
                listStyle: "none",
                textDecoration: "none",
                marginLeft: "5%",
              }}
            >
              <div
                className="checklist_head_main"
                style={{
                  background: "#EEEEEE",
                  color: "#ffffff",
                  borderRadius: "5px",
                  border: "none",
                  width: "220px",
                  boxShadow: "none",
                  fontFamily: "Gorditas",
                }}
              >
                <p
                  style={{
                    color: "#E0971B",
                    fontSize: "16px",
                    fontWeight: "600",
                    marginTop: "4.5%%",
                    paddingTop: "5%",
                    fontFamily: "Gorditas",
                    letterSpacing: "0.2px",
                  }}
                >
                  OFFBOARDING
                </p>
              </div>
            </Link>

            <div
              className="newG"
              style={{ marginLeft: "3%", width: "10rem", marginTop: "2%" }}
            >
                <div div className="user-job">
                  <div>
                    {" "}
                    <img
                      src={Maskjob4}
                      style={{ marginLeft: "15px", marginTop: "10px" }}
                    />
                  </div>
                  <div className="post">
                    <button
                      style={{ border: "0px", backgroundColor: "white" }}
                      className="post1" onClick={clickbtnnew}
                    >
                      NEW TASK
                    </button>
                  </div>
                </div>
            </div>
          </div>
        </div>

        <div
          className="checklist__20"
          style={{ marginTop: "3%", marginLeft: "-3.5%" }}
        >
          <div
            className="checklist__20_1"
            style={{ display: "flex", flexDirection: "row" }}
          >
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>Prepare company welcome kit</p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{
                  marginTop: "5%",
                  color: "black",
                  marginLeft: "3%",
                  marginBottom: "5%",
                }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>CHECKBOX</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Prepare company welcome kit
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p> HR-IN-CHARGE</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      1 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "30%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit} onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}>
                        {" "}
                        <img src={delete1} onClick={clickdel}/>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Please prepare a welcome kit for the new employee:
                    </p>
                    <p style={{ marginTop: "-4%" }}>1.ID BADGE</p>
                    <p style={{ marginTop: "-6%" }}>2. CONTRACT</p>
                    <p style={{ marginTop: "-6%" }}>3 ...</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>Prepare Workstation</p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{ marginTop: "5%", color: "black", marginLeft: "3%" }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>CHECKBOX</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Prepare Workstation
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>LINE MANAGER</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      1 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "30%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit}onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}>
                        {" "}
                        <img src={delete1} onClick={clickdel}/>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Please ensure that your new team member have a prepared
                      workstation with:
                    </p>
                    <p style={{ marginTop: "-4%" }}>1.LAPTOP</p>
                    <p style={{ marginTop: "-6%" }}>2. WORK EMAIL</p>
                    <p
                      style={{ marginTop: "-6%", textDecoration: "uppercase" }}
                    >
                      3 Intranet/Team sites access
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>
                  Submit Document Soft copy of ID card
                </p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{
                  marginTop: "5%",
                  color: "black",
                  marginLeft: "3%",
                  marginBottom: "6%",
                }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>File Upload</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Soft copy of ID card
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>Employee</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      1 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "30%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit}onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}onClick={clickdel}>
                        {" "}
                        <img src={delete1} />
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Please scan both sides of your National Identification
                      Card and upload the file here.
                      <br /> Recommended format: PDF
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginLeft: "3%",
              marginTop: "2%",
            }}
          >
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>
                  Learn team members faces before joining
                </p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{
                  marginTop: "5%",
                  color: "black",
                  marginLeft: "3%",
                }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>CHECKBOX</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      team members faces before joining
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>Employee</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      1 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "16%",
                        marginBottom: "5%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit}onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}>
                        {" "}
                        <img src={delete1} onClick={clickdel}/>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Download the Grove app, go to Directory to learn your
                      team's faces today and impress everyone on your first day.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>
                  Collect Documents - Hard Copies
                </p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{ marginTop: "5%", color: "black", marginLeft: "3%" }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>CHECKBOX</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Collect Documents - Hard Copies
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p> HR-IN-CHARGE</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      0 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "30%",
                        marginBottom: "5%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit}onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}>
                        {" "}
                        <img src={delete1}onClick={clickdel} />
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Collect all necessary hard-copy documents from the new
                      hire:
                    </p>
                    <p style={{ marginTop: "-4%" }}>1. ID card photocopies.</p>
                    <p style={{ marginTop: "-6%" }}>2. Health check record.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>
                  Welcome and introduce new employee to the team
                </p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{ marginTop: "5%", color: "black", marginLeft: "3%" }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>FILE UPLOAD</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      new employee to the team
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p> LINE MANAGER</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      0 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "12%",
                        marginBottom: "5%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit}onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}>
                        {" "}
                        <img src={delete1} onClick={clickdel}/>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>-</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginLeft: "3%",
              marginTop: "2%",
              marginBottom: "5%",
            }}
          >
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>
                  Be on time and ready for your first day
                </p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{ marginTop: "5%", color: "black", marginLeft: "3%" }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>CHECKBOX</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Be on time and ready your first day
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p> employee</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      0 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "30%",
                        marginBottom: "3%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit}onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}>
                        {" "}
                        <img src={delete1} onClick={clickdel}/>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>-</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>Enjoy lunch with your team</p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{ marginTop: "5%", color: "black", marginLeft: "3%" }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>CHECKBOX</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Enjoy lunch with your team
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>HR-IN-CHARGE</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      0 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "30%",
                        marginBottom: "3%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit}onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}>
                        {" "}
                        <img src={delete1} onClick={clickdel}/>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Take the initiative, invite your team members to join you
                      for lunch and get to know everyone.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="checklist__20_2_1" style={{ marginLeft: "3%" }}>
              <div className="checklist__20_3" style={{ marginTop: "7%" }}>
                <p style={{ fontSize: "16px" }}>Provide your Home Address</p>
              </div>
              <div
                className="checklist__20_4_1"
                style={{ marginTop: "5%", color: "black", marginLeft: "3%" }}
              >
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK TYPE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p>Employee Information</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>TASK NAME</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Provide your Home Address
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>ASSIGNEE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p> EMPLOYEE</p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "35%" }}
                  >
                    <p>DUE DATE</p>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      {" "}
                      1 day before join date
                    </p>
                  </div>
                </div>
                <div
                  className="checklist__20_data"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                    marginTop: "-2%",
                  }}
                >
                  <div
                    className="checklist__20_data_1_1"
                    style={{
                      width: "35%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}> Description</p>
                    <div
                      className="checklist__20_data_img"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        marginTop: "30%",
                        marginBottom: "3%",
                      }}
                    >
                      <Link>
                        {" "}
                        <img
                          src={edit}onClick={clickbtn}
                          style={{ width: "16px", width: "16px" }}
                        />
                      </Link>
                      <Link style={{ marginLeft: "3%" }}>
                        {" "}
                        <img src={delete1} onClick={clickdel}/>
                      </Link>
                    </div>
                  </div>
                  <div
                    className="checklist__20_data_1_1"
                    style={{ width: "65%" }}
                  >
                    <p style={{ textDecoration: "UPPERCASE" }}>
                      Please provide the address you are registered to in the
                      Household Booklet. Accurate information will help the
                      company process your benefits faster
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
      {dec ? (
        <div className="upload-back" style={{position:"relative", marginTop:"-82rem",height:"172vh"}}>
        <div style={{position:"inherit", marginTop:"3em"}}>
        <div
          className="checklist12_1"
          style={{position:"relative", marginLeft: "23%", marginTop: "6%", marginBottom: "3%" }}
        >
          <div className="checklist12_maindata">
            <div
              className="holiday_head"
              style={{
                alignItems: "center",
                textAlign: "center",
                justifyContent: "center",
              }}
            >
              <p>Edit Task</p>
              <div
                className="holiday_line"
                style={{ width: "90%", marginLeft: "5%" }}
              ></div>
            </div>
  
            <div className="checklist12_data">
              <div className="checklist12_data_1">
                <div
                  class="form-group"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    marginLeft: "4.5%",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="basi-jobtitle">
                      Task Name
                    </label>
                    <span
                      className="required-sym"
                      style={{ marginTop: "1%", marginLeft: "0.5%" }}
                    ></span>
                  </div>
                  <input
                    type="text"
                    class="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Task Name"
                    className="bas-form-enter-1"
                    style={{
                      marginTop: "1%",
                      paddingLeft: "3%",
                      width: "80%",
                      borderRadius: "5px",
                      border: "1px solid #EEEEEE",
                      background: "#FAFAFA",
                    }}
                    name="name"
                  />
                </div>
  
                <div
                  class="form-group"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    marginLeft: "4.5%",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="basi-jobtitle">
                      Task Type
                    </label>
                    <span
                      className="required-sym"
                      style={{ marginTop: "1%", marginLeft: "0.5%" }}
                    ></span>
                  </div>
                  <input
                    type="text"
                    class="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder=" Task Type"
                    className="bas-form-enter-1"
                    style={{
                      marginTop: "1%",
                      paddingLeft: "3%",
                      width: "80%",
                      borderRadius: "5px",
                      border: "1px solid #EEEEEE",
                      background: "#FAFAFA",
                    }}
                    name="name"
                  />
                </div>
                <div
                  class="form-group"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    marginLeft: "4.5%",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="basi-jobtitle">
                      Assignee
                    </label>
                    <span
                      className="required-sym"
                      style={{ marginTop: "1%", marginLeft: "0.5%" }}
                    ></span>
                  </div>
                  <input
                    type="text"
                    class="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Assignee"
                    className="bas-form-enter-1"
                    style={{
                      marginTop: "1%",
                      paddingLeft: "3%",
                      width: "80%",
                      borderRadius: "5px",
                      border: "1px solid #EEEEEE",
                      background: "#FAFAFA",
                    }}
                    name="name"
                  />
                </div>
                <div
                  class="form-group"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    marginLeft: "4.5%",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="basi-jobtitle">
                      Due date
                    </label>
                    <span
                      className="required-sym"
                      style={{ marginTop: "1%", marginLeft: "0.5%" }}
                    ></span>
                  </div>
                  <input id="dateRequired" type="date" name="dateRequired" defaultValue={defaultValue}
                    style={{ marginTop: "1%", paddingLeft: "3%",width: "20%",borderRadius: "5px",border: "1px solid #EEEEEE",background: "#FAFAFA", }}/>
                </div>
  
                <div
                  className="txt-data"
                  style={{ marginLeft: "4%", width: "90%" }}
                >
                  <RichTextEditor initialValue="" getValue={getValue} />
                </div>
                <div className="testing-btn checklist__btn" style={{marginLeft: "8%", marginBottom: "3%", marginTop: "3%",marginLeft: "22%",}}>
                    <button className="testing-button" onClick={clickbtnn}>Confirm</button>
                    <button className="testing-button" onClick={clickbtnn}> Cancel </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    ): null}
    {dec1 ? (
        <div className="upload-back" style={{position:"relative", marginTop:"-82rem",height:"172vh"}}>
        <div style={{position:"inherit", marginTop:"3em"}}>
        <div
          className="checklist12_1"
          style={{position:"relative", marginLeft: "23%", marginTop: "6%", marginBottom: "3%" }}
        >
          <div className="checklist12_maindata">
            <div
              className="holiday_head"
              style={{
                alignItems: "center",
                textAlign: "center",
                justifyContent: "center",
              }}
            >
              <p>New Task</p>
              <div
                className="holiday_line"
                style={{ width: "90%", marginLeft: "5%" }}
              ></div>
            </div>
  
            <div className="checklist12_data">
              <div className="checklist12_data_1">
                <div
                  class="form-group"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    marginLeft: "4.5%",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="basi-jobtitle">
                      Task Name
                    </label>
                    <span
                      className="required-sym"
                      style={{ marginTop: "1%", marginLeft: "0.5%" }}
                    ></span>
                  </div>
                  <input
                    type="text"
                    class="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Task Name"
                    className="bas-form-enter-1"
                    style={{
                      marginTop: "1%",
                      paddingLeft: "3%",
                      width: "80%",
                      borderRadius: "5px",
                      border: "1px solid #EEEEEE",
                      background: "#FAFAFA",
                    }}
                    name="name"
                  />
                </div>
  
                <div
                  class="form-group"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    marginLeft: "4.5%",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="basi-jobtitle">
                      Task Type
                    </label>
                    <span
                      className="required-sym"
                      style={{ marginTop: "1%", marginLeft: "0.5%" }}
                    ></span>
                  </div>
                  <input
                    type="text"
                    class="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder=" Task Type"
                    className="bas-form-enter-1"
                    style={{
                      marginTop: "1%",
                      paddingLeft: "3%",
                      width: "80%",
                      borderRadius: "5px",
                      border: "1px solid #EEEEEE",
                      background: "#FAFAFA",
                    }}
                    name="name"
                  />
                </div>
                <div
                  class="form-group"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    marginLeft: "4.5%",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="basi-jobtitle">
                      Assignee
                    </label>
                    <span
                      className="required-sym"
                      style={{ marginTop: "1%", marginLeft: "0.5%" }}
                    ></span>
                  </div>
                  <input
                    type="text"
                    class="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Assignee"
                    className="bas-form-enter-1"
                    style={{
                      marginTop: "1%",
                      paddingLeft: "3%",
                      width: "80%",
                      borderRadius: "5px",
                      border: "1px solid #EEEEEE",
                      background: "#FAFAFA",
                    }}
                    name="name"
                  />
                </div>
                <div
                  class="form-group"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    marginLeft: "4.5%",
                  }}
                >
                  <div style={{ display: "flex" }}>
                    <label for="exampleInputEmail1" className="basi-jobtitle">
                      Due date
                    </label>
                    <span
                      className="required-sym"
                      style={{ marginTop: "1%", marginLeft: "0.5%" }}
                    ></span>
                  </div>
                  <input id="dateRequired" type="date" name="dateRequired" defaultValue={defaultValue}
                    style={{ marginTop: "1%", paddingLeft: "3%",width: "20%",borderRadius: "5px",border: "1px solid #EEEEEE",background: "#FAFAFA", }}/>
                </div>
  
                <div
                  className="txt-data"
                  style={{ marginLeft: "4%", width: "90%" }}
                >
                  <RichTextEditor initialValue="" getValue={getValue} />
                </div>
                <div className="testing-btn checklist__btn" style={{marginLeft: "8%", marginBottom: "3%", marginTop: "3%",marginLeft: "22%",}}>
                    <button className="testing-button" onClick={clickbtnn}>Confirm</button>
                    <button className="testing-button" onClick={clickbtnn}> Cancel </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    ): null}
    {dec2 ? (
        <div className="upload-back" style={{position:"fixed", marginTop:"-82rem",height:"104vh", overflow:"hidden"}}>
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

export default CheckList25;
