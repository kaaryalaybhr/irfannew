import React, { useState } from "react";
import "./Popupscss.css";
import dashblur from './images/dashblur.jpeg'
import {IoIosRadioButtonOn} from 'react-icons/io'
import {IoMdRadioButtonOn} from "react-icons/io"
import {ImRadioUnchecked} from 'react-icons/im'
import { IoMdRadioButtonOff } from "react-icons/io";
import {Link, json} from 'react-router-dom'
function EmailVer() {
  const [row1, setrow1]= useState("Onboard New Employees")
  const [row2, setrow2]= useState("I want to onboard new employees in a consistent and systematic way.")
  const [Style, setStyle] = useState("none");
  const [clicked,setclick] = useState(false);
   const [back, setback] = useState("none");
   const [set, notset] = useState(false);
  const click= () => {
       setclick(clicked ? false: true);
  }
 const [clicked1, setclick1] = useState(false);
 const click1 = () => {
   setclick1(clicked1 ? false : true);
 };
  const [clicked2, setclick2] = useState(false);
  const click2 = () => {
    setclick2(clicked2 ? false : true);
  };
   const [clicked3, setclick3] = useState(false);
   const click3 = () => {
     setclick3(clicked3 ? false : true);
   };
  const clickbtn = () => {
    setStyle("flex");
     setback("blur(8px)");
  };
  const clickbtnn = () => {
    setStyle("none");
     setback("none");
  };
  const value = "name";
  const radioButtons = document.querySelectorAll('input[type="radio"][name="f"]');

  // Loop through the radio buttons and add event listeners to save the selected value to local storage
  radioButtons.forEach(function(button) {
    button.addEventListener('click', function() {
      // window.location.href=("/Emailver")
    });
  });
  const handleSave = ()=>{
    const selectedCharu = JSON.stringify(row1);
    const myData = JSON.parse(localStorage.getItem('popup'))
    myData.radioButtons = selectedCharu;
    localStorage.setItem('logina', JSON.stringify(myData));
    // const res = fetch("http://localhost:8080/api/v1/login", {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(myData)
    // })
    window.location.href=("/validations")
  }
  
  return (
    <div>
      <div className="btr" style={{ filter: back }}>
        <img src={dashblur} style={{ height: "100vh", width: "100%" }} />
      
      </div>
      <div className="App-1" style={{ display: 'flex' }}>
        <div className="content-ver">
          <p className="heading--2">
            What will you mainly use{" "}
            <span style={{ color: "#E0791B" }}> Kaaryalay </span> for ?
          </p>

          <div className="child-1-2" style={{ marginTop: "8%" }}>
            <p className="child-1-1 ">
              <div className="content--1">
                <div style={{ display: "flex" }}>
                  <p
                    onClick={click}
                    style={{
                      alignItems: "center",
                      marginTop: "3%",
                      marginRight: "0%",
                    
                    }}
                  >
                    {" "}
                    <input
                    type="radio"
                    id="html"
                    name="f"
                    value="HTML"
                    className="bid"
                  />
                    
                  </p>

                  <div>
                    <h3
                      style={{
                        width: "100%",
                        marginLeft: "3%",
                        marginTop: "2%",
                      }}
                      className="ver-1"
                    >
                      {row1}
                    </h3>

                    <p
                      style={{
                        width: "100%",
                        marginLeft: "3%",
                        position: "relative",
                        top: "-10%",
                      }}
                    >
                      {row2}
                    </p>
                  </div>
                </div>
              </div>
            </p>
            <p className="child-1-1 ">
              <div className="content--1">
                <div style={{ display: "flex" }}>
                  <p
                    onClick={click3}
                    style={{
                      alignItems: "center",
                      marginTop: "3%",
                    }}
                  >
                    {" "}
                    <input
                    type="radio"
                    id="html"
                    name="f"
                    value="HTML"
                    className="bid"
                  />
                  </p>

                  <div>
                    <h3
                      style={{
                        width: "100%",
                        marginLeft: "3%",
                        marginTop: "2%",
                      }}
                      className="ver-1"
                    >
                      {row1}
                    </h3>

                    <p
                      style={{
                        width: "100%",
                        marginLeft: "3%",
                        position: "relative",
                        top: "-10%",
                      }}
                    >
                      {row2}
                    </p>
                  </div>
                </div>
              </div>
            </p>
            <p className="child-1-1 ">
              <div className="content--1">
                <div style={{ display: "flex" }}>
                  <p
                    onClick={click1}
                    style={{
                      alignItems: "center",
                      marginTop: "3%",
                    }}
                  >
                    {" "}
                    <input
                    type="radio"
                    id="html"
                    name="f"
                    value="HTML"
                    className="bid"
                  />
                  </p>

                  <div>
                    <h3
                      style={{
                        width: "100%",
                        marginLeft: "3%",
                        marginTop: "2%",
                      }}
                      className="ver-1"
                    >
                      {row1}
                    </h3>

                    <p
                      style={{
                        width: "100%",
                        marginLeft: "3%",
                        position: "relative",
                        top: "-10%",
                      }}
                    >
                      {row2}
                    </p>
                  </div>
                </div>
              </div>
            </p>
            <p className="child-1-1 ">
              <div className="content--1">
                <div style={{ display: "flex" }}>
                  <p
                    onClick={click2}
                    style={{
                      alignItems: "center",
                      marginTop: "3%",
                    }}
                  >
                    {" "}
                    <input
                    type="radio"
                    id="html"
                    name="f"
                    value="HTML"
                    className="bid"
                  />
                  </p>

                  <div>
                    <h3
                      style={{
                        width: "100%",
                        marginLeft: "3%",
                        marginTop: "2%",
                      }}
                      className="ver-1"
                    >
                      {row1}
                    </h3>

                    <p
                      style={{
                        width: "100%",
                        marginLeft: "3%",
                        position: "relative",
                        top: "-10%",
                      }}
                    >
                     {row2}
                    </p>
                  </div>
                </div>
              </div>
            </p>
          </div>
          <div className="btn--9">
            <Link to="#" style={{ width: "50%" }}>
              <button
                onClick={handleSave}
                className="button--2"
                style={{ width: "100%" }}
              >
                Continue{" "}
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailVer;
