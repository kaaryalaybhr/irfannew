import React,{useState} from 'react';
import { Container, Row, Col } from "react-bootstrap";
import jobs from "../../images/manage-employee2.png";
import './Employee13.css'
import candidate from "../../images/dircetory.png";
import { Link } from "react-router-dom";
import setting from "../../images/org-chart2.png";
import searchbar from "../../images/search_black_24dp 1.png";
import Header from "../../Header";
import ell from "../../images/zoom-in 1.png"
import ed from "../../images/Group 2461.png"
import DropdownToggle from 'react-bootstrap/esm/DropdownToggle';
import DropdownMenu from 'react-bootstrap/esm/DropdownMenu';
import DropdownItem from 'react-bootstrap/esm/DropdownItem';
import Dropdown from 'react-bootstrap/Dropdown'
import Qrg from './Qrg'
import {PinchGestureHandler} from "react";
import { transform } from 'framer-motion';





export default function Userdata() {
    const [data, setdata] = useState(true);
    const [opac, setopac] = useState("10");
    const [data0,setdata0] = useState("All Department");
    const [data1,setdata1] = useState("All Office");

    const [scale, setScale] = useState(1);

    const handleZoomIn = () => {
      setScale(scale + 0.1);
    };
  
    const handleZoomOut = () => {
      setScale(scale - 0.1);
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
    // const [scale, setScale] = useState(1);

    const handleScroll = (e) => {
      if (e.deltaY > 0) {
        setScale((prevScale) => prevScale - 0.1);
      } else if (e.deltaY < 0) {
        setScale((prevScale) => prevScale + 0.1);
      }
    };
    
    return (
        <div style={{overflow:'hidden', width:"100%"}}>
        <Header Employee="true"/>
        <Container>
              <div onClick={showsearch} className="Employee13-1">
                <div className="Employee13-2" style={{ display: "flex" }}>
                  <img
                    src={searchbar}
                    className="Employee13-3"
                    style={{ opacity: opac }}
                  />
  
                  <input
                    type="search"
                    placeholder="Search"
                    style={{ width: "60%", paddingLeft: "3%" }}
                    className="Employee13-4"
                    onClick={showicon}
                  />
                 <div className="bog" style={{marginLeft:"2rem"}}>
              <Link to="/Employee1">
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <img src={jobs}  className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"0rem"}} />
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Employee12"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-2rem"}}>
                  <img src={candidate} className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"-0.5rem"}}/>
                </div>
              </Link>
            </div>
            <div className="bog" style={{ backgroundColor: "#ffffff" }}>
              <Link
                to="/Employee13"
                style={{ textDecoration: "none", ListStyle: "none" }}
              >
                <div style={{ display: "flex", flexDirection: "column", marginLeft:"-3.5rem" }}>
                  <img src={setting} className="bog-icon-2" style={{marginTop:"-0.5rem", marginLeft:"-1.5rem"}} />
                </div>
              </Link>
            </div>
                  </div>
                </div>
                <div
            style={{ display: "flex", flexDirection: "row", width: "200%" }}
            className="Employee13-6"
          >
            <div
              className="rec-drop"
              style={{ marginLeft: "15%", position: "relative", left: "0%" }}
            >
                <Dropdown>
                <DropdownToggle
                  variant="sucess"
                  id="dropdown_basic"
                  className="Employee12-7"
                  style={{
                    marginleft: "-3%",
                    margintop: "7%",
                    width: "12rem",
                    backgroundColor: "#FAFAFA",
                  }}
                >
                  <span style={{ color: "#003666", fontFamily: "Inter" }}>
                    {data0}
                  </span>
                </DropdownToggle>
                <DropdownMenu style={{ marginLeft: "11rem", width: "12rem" }}>
                  <DropdownItem
                    href="#/action-1"
                    onClick={() => setdata0("Developer")}
                  >
                    <div style={{ display: "flex" }}>
                      <h6 style={{ marginLeft: "10%", marginTop: "3%" }}>
                        Developer
                      </h6>
                    </div>
                  </DropdownItem>
                  <DropdownItem
                    href="#/action-1"
                    onClick={() => setdata0("Account Team")}
                  >
                    <div style={{ display: "flex" }}>
                      <h6 style={{ marginLeft: "10%", margintop: "5%" }}>
                        Account Team
                      </h6>
                    </div>
                  </DropdownItem>
                  <DropdownItem
                    href="#/action-1"
                    onClick={() => setdata0("Admin")}
                  >
                    <div style={{ display: "flex" }}>
                      <h6 style={{ marginLeft: "10%", margintop: "5%" }}>
                        Admin
                      </h6>
                    </div>
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
            <div
              className="Employee12-1000"
              style={{
                marginLeft: "1%",
                position: "relative",
                marginTop: "-0.8rem",
              }}
            >
              <Dropdown>
                <DropdownToggle
                  variant="sucess"
                  id="dropdown_basic"
                  className="Employee12-7"
                  style={{ width: "19rem" }}
                >
                  <span style={{ color: "#003666", fontFamily: "Inter" }}>
                    {data1}
                  </span>
                </DropdownToggle>
                <DropdownMenu style={{ marginLeft: "18rem", width: "19rem" }}>
                  <DropdownItem
                    href="#/action-1"
                    onClick={() => setdata1("Beyond Human resource")}
                  >
                    <div style={{ display: "flex" }}>
                      <h6 style={{ marginLeft: "10%", margintop: "5%" }}>
                        Beyond Human resource
                      </h6>
                    </div>
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
                </div>
              </div>
              </Container>
              <Container>
                <div style={{textAlign:"right"}}>
                  <img src={ell} onClick={handleZoomIn} className="SSAW" />
                  <img src={ed} onClick={handleZoomOut} className="SSAW"/>
                  {/* <button onClick={handleZoomIn} className="SSAW">+</button>
                  <button onClick={handleZoomOut}>-</button> */}
                </div>
                  <div className='awswq'>
                      <div className="org-chart-container" onWheel={handleScroll}>
                        <div className="org-chart" style={{ transform: `scale(${scale})` }}>
                          <Qrg />
                        </div>
                      </div>
                  </div>
                </Container>
              </div>
            
           
    )
}