import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Header from "./Header";
import airplane from "./images/employee-time-off2.png";
import off from "./images/my-timeof2f.png";
import airplane1 from "./images/202.png";
import off1 from "./images/team-time-off2.png";
import settings from "./images/settings-1.png";
import mytimeoff from "./images/my timeoff (2).png";
import searchbar from "./images/search_black_24dp 1.png";
import { Link } from "react-router-dom";
import aw from "./images/download 5.png"
import star from "./images/star 1.png";
import Dropdown from "react-bootstrap/Dropdown";
import cloudtype from './images/cloudtype.png';
import Maskjob4 from "./images/Mask group--1.png";
import timeoffupload from "./images/timeoffupload.png"
import "./Mytimeoff.css";

function Mytimeoff() {
  const [data, setdata] = useState(true);
  const [data0, setedata0] = useState("All Types");
  const [data01, setdata01] = useState("All Status");

  const [opac, setopac] = useState("10");
  const [pad,setpad] = useState("0%");
  const [changepad,setchange] = useState(true);
  const changepadding = () => {



    
    {changepad ? setpad("-3%") : setpad("0%")}
    setchange(false);
  }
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
       const data1 = [
         {
           From: "22 Apr 2022",
           To: " 31 May 2022",
           Total: "28 Days",
           Type: "Sick Leave",
           Attachment: "1 file",
           Status: "Rejected",
           uploadImg: timeoffupload,
           colorshow: "#E0791B",
         },
         {
           From: "22 Apr 2022",
           To: " 31 May 2022",
           Total: "28 Days",
           Type: "Sick Leave",
           Attachment: "",
           Status: "Rejected",
           uploadImg: timeoffupload,
           colorshow: "#E0791B",
         },

         {
           From: "22 Apr 2022",
           To: " 31 May 2022",
           Total: "28 Days",
           Type: "Sick Leave",
           Attachment: "",
           Status: "Rejected",
           uploadImg: timeoffupload,
           colorshow: "#E0791B",
         },
         {
           From: "22 Apr 2022",
           To: " 31 May 2022",
           Total: "28 Days",
           Type: "Sick Leave",
           Attachment: "",
           Status: "Rejected",
           uploadImg: timeoffupload,
           colorshow: "#E0791B",
         },
       ];
  return (
    <div>
      <Header Timeoff="true" />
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
                to="/Mytimeoff3"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-2rem"}}>
                  <img src={off1} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"-0.5rem"}}/>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Mytimeoff4"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={airplane} className="bog-icon-2" style={{marginTop:"-0.2rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Mytimeoff5"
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
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              position: "relative",
              marginTop: "-1%",
            }}
          >
            <p className="dash-time-p">You have 5.323 Annual days left.</p>
            <img
              src={star}
              style={{
                height: "30px",
                width: "30px",
                marginLeft: "1%",
                marginTop: "-1%",
              }}
            />
          </div>
        </div>
        <div className="timeoff-dropdowns">
          <div className="timeoff-dropdowns-1">
            <div
              className="rec-drop"
              style={{ marginLeft: "0%", position: "relative", left: "0%" }}
            >
              <Dropdown>
                <Dropdown.Toggle
                  variant="success"
                  id="dropdown-basic"
                  className="dropdown__status timeoff-dropdwons-padding"
                  style={{ marginLeft: "-3%", marginTop: "0.2%" ,width:'15rem'}}
                >
                  {data0}
                </Dropdown.Toggle>

                <Dropdown.Menu style={{ marginLeft: "13rem" }}>
                  <Dropdown.Item href="#/action-1">
                    {" "}
                    <div
                      style={{ display: "flex" }}
                      onClick={() => {
                        setedata0("Engagement");
                      }}
                    >
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Engagement
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item
                    href="#/action-2"
                    style={{ backgroundColor: "#ffffff" }}
                  >
                    {" "}
                    <div
                      style={{ display: "flex", backgroundColor: "#FFFFFF" }}
                      onClick={() => {
                        setedata0("Relative Funeral");
                      }}
                    >
                      <h6
                        style={{
                          marginLeft: "5%",
                          marginTop: "5%",
                          color: "#003666",
                        }}
                      >
                        Relative Funeral
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-3">
                    {" "}
                    <div
                      style={{ display: "flex" }}
                      onClick={() => {
                        setedata0("Wedding");
                      }}
                    >
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Wedding
                      </h6>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div
              className="rec-drop"
              style={{
                marginLeft: "0%",
                position: "relative",
                left: "0%",
                marginLeft: "5%",
                height: "50px",
              }}
            >
              <Dropdown>
                <Dropdown.Toggle
                  variant="success"
                  id="dropdown-basic"
                  className="dropdown__status timeoff-dropdwons-padding"
                  style={{ marginLeft: "-3%", marginTop: "0.2%" }}
                >
                  {data01}
                </Dropdown.Toggle>

                <Dropdown.Menu style={{ marginLeft: "9rem" }}>
                  <Dropdown.Item href="#/action-1">
                    {" "}
                    <div
                      style={{ display: "flex" }}
                      onClick={() => {
                        setdata01("Approved");
                      }}
                    >
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Approved
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-2">
                    {" "}
                    <div
                      style={{ display: "flex" }}
                      onClick={() => {
                        setdata01("Pending");
                      }}
                    >
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Pending
                      </h6>
                    </div>
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-3">
                    {" "}
                    <div
                      style={{ display: "flex" }}
                      onClick={() => {
                        setdata01("Cancelled");
                      }}
                    >
                      <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                        Cancelled
                      </h6>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            <div
              className="rec-drop timeoff-date"
              style={{
                marginLeft: "0%",
                position: "relative",
                left: "0%",
                marginLeft: "4%",
                height: "43px",
              }}
            >
              <input
                id="dateRequired"
                type="date"
                name="dateRequired"
                defaultValue={defaultValue}
                className="timeoff-dateinput"
              />
            </div>
            <div
              className="rec-drop timeoff-date"
              style={{
                marginLeft: "0%",
                position: "relative",
                left: "0%",
                marginLeft: "4%",
                height: "43px",
              }}
            >
              <input
                id="dateRequired"
                type="date"
                name="dateRequired"
                defaultValue={defaultValue}
                className="timeoff-dateinput"
              />
            </div>
            <div className="new-jab" style={{ marginTop: "-0.5%",marginLeft:'-4%' }}>
              <Link
                style={{ textDecoration: "none", listStyle: "none" }}
                to="/Mytimeoff2"
              >
                <div div className="user-job" >
                  <div>
                    {" "}
                    <img
                      src={Maskjob4}
                      style={{ marginLeft: "15px", marginTop: "10px" }}
                    />
                  </div>
                  <div className="post">
                    <p>NEW REQUEST</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
        <div className="timeoff-center">
          <div className="timeoff-center-1" style={{ marginLeft: "-20%" }}>
            <Link
              to="/Mytimeoff"
              style={{ listStyle: "none", textDecoration: "none" }}
            >
              <div className="myrequest">
                <p>MY REQUEST</p>
              </div>
            </Link>

            <Link
              to="/Mytimeoff1"
              style={{
                listStyle: "none",
                textDecoration: "none",
                marginLeft: "5%",
              }}
            >
              <div
                className="myrequest"
                style={{ background: "white", color: "#003666" }}
              >
                <p style={{ color: "#003666" }}>BALANCE HISTORY</p>
              </div>
            </Link>
          </div>
        </div>
        {/* <img src={cloudtype} style={{ float: "right", marginRight: "6%" }} /> */}
        <div className="timeoff-data">
          <div
            className="timeoff-heading"
            style={{ marginTop: "0.7%", marginBottom: "1%" }}
          >
            <div className="timeoff-head-1">
              <p>Form</p>
            </div>
            <div className="timeoff-head-1">
              <p>To</p>
            </div>
            <div className="timeoff-head-1">
              <p>Total</p>
            </div>
            <div className="timeoff-head-1">
              <p>Type</p>
            </div>
            <div className="timeoff-head-1">
              <p>Attachment</p>
            </div>
            <div className="timeoff-head-1">
              <p>Status</p>
            </div>
            <div>
              <p></p>
            </div>
          </div>
          <div className="timeoff-line"></div>

          <div className="timeoff-main">
            {data1.map((data) => {
              return (
                <div className="timeoff-data--1">
                  <div className="timeoff-data-2">
                    <p>{data.From}</p>
                    <p style={{ marginLeft: "8%" }}>{data.To}</p>
                    <p style={{ marginLeft: "8.5%" }}>{data.Total}</p>
                    <p style={{ marginLeft: "10.5%" }}>{data.Type}</p>
                    <p style={{ marginLeft: "10.5%" }}>{data.Attachment}</p>
                    {data.Attachment ? (
                      <p style={{ marginLeft: "12%", color: data.colorshow }}>
                        {data.Status}
                      </p>
                    ) : (
                      <p style={{ marginLeft: "15%" }}>{data.Status}</p>
                    )}

                    <div
                      className="timeoff-upload"
                      style={{
                        height: "10px",
                        width: "16px",
                        marginLeft: "6%",
                        marginTop: "1%",
                      }}
                    >
                      <label for="time-input">
                        <img
                          src={aw}
                          style={{ height: "20px", width: "20px" }}
                        />
                      </label>
                    </div>
                  </div>
                  <div className="timeoff-line-2"></div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Mytimeoff;
