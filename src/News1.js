import React from "react";
import {useState} from 'react';
import './News1.css';
import Header from "./Header";
import { Container, Row, Col, Dropdown } from "react-bootstrap";
import searchbar from "./images/search_black_24dp 1.png";
import timeoffupload from "./images/timeoffupload.png"


function News(){
    const [data, setda] = useState(true);
    const [o, seto] = useState("10");
    const defaultValue = date.toLocaleDateString("en-CA");
    const date = new Date();
    const futureDate = date.getDate() + 3;
    date.setDate(futureDate);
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
    
    const shows = () => {
      seto("0.1");
    };
    const showi = (e) => {
      if (data) {
        setda(false);
      } else {
        setda(true);
        seto("10");
      }
    };
    

    return(
        <div style={{overflow:"hidden"}}>
            <Header />
            <Container>
          <div onClick={shows} className="New-1">
            <div className="New-2" style={{ display: "flex" }}>
              <img
                src={searchbar}
                className="New-3"
                style={{ opacity: o }}
              />

              <input
                type="search"
                placeholder="Search"
                style={{ width: "60%", paddingLeft: "3%" }}
                className="New-4"
                onClick={showi}
              />
              </div>
              </div>
              <div>
              <div className="New-5">
          <div className="New-6">
            <div
              className="rec-drop"
              style={{ marginLeft: "0%", position: "relative", left: "0%" }}
            >
              <Dropdown>
                <Dropdown.Toggle
                  variant="success"
                  id="dropdown-basic"
                  className="dropdown__status timeoff-dropdwons-padding"
                  style={{ marginLeft: "-3%", marginTop: "0.2%" }}
                >
                  All Types
                </Dropdown.Toggle>

                <Dropdown.Menu style={{ marginLeft: "9rem" }}>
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
                        Engagement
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
                        Relative Funeral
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
                        Wedding
                      </h6>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <div
              className="rec-drop timeoff-date"
              style={{
                marginLeft: "0%",
                position: "relative",
                left: "0%",
                marginLeft: "5%",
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
                marginLeft: "5%",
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
            </div>
            </div>
            </div>
              </div>
              </Container>
        </div>


    )
}
export default News