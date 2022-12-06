import React,{useState} from 'react'
import './Editholidat.css'
import {Link} from 'react-router-dom'
import { useEffect } from 'react';
function Editholiday() {


const initialValues = {
  name: "something"
}
             const [logindata,setname] = useState(initialValues);
             const [nameError,setnameError] = useState("");
             const [moveto,setmoveto] = useState(false)
            const handleChange = () => {
                           
              if(logindata.name == "something"){

              }
              else{
                
                    const userregex =
                      /^[a-zA-Z0-9]([._ -](?![._ -])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;

                    const regex = /[a-z0-9]+@[a-z]+\.[a-z]{2,3}/;
                    const regexlastname =
                      /^[a-zA-Z0-9]([._ -](?![._ -])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;
                    const phoneregex =
                      /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/;

                    if (!userregex.test(logindata.name)) {
                      setnameError("Please Enter valid Name");
                      setmoveto(false)
                    } else {
                      setnameError("");
                      setmoveto(true);
                    }
                  
                
              }
            }
            useEffect(handleChange,[logindata]);
     const date = new Date();
     const futureDate = date.getDate() + 3;
     date.setDate(futureDate);
     const defaultValue = date.toLocaleDateString("en-CA");
  return (
    <div style={{ overFlow: "hidden" }}>
      <div className="upl010" style={{ overFlow: "hidden" }}>
        <div className="holiday_main">
          <div className="holiday_head">
            <p>Edit Holiday</p>
            <div className="holiday_line"></div>
          </div>
          <div className="holiday_head_1">
            <div style={{ display: "flex", marginLeft: "4%", marginTop: "2%" }}>
              <label
                for="exampleInputEmail1"
                className="basi-jobtitle"
                style={{ fontFamily: "Inter" }}
              >
                Holiday Name
              </label>
              <span className="required-sym" style={{ marginTop: "1%" }}></span>
            </div>
            <div>
              <input
                type="text"
                style={{
                  width: "94%",
                  borderRadius: "10px",
                  height: "50px",
                  paddingLeft: "10px",
                  backgroundColor: "#FAFAFA",
                }}
                placeholder="New Year's Day"
                className="timeoff__input_1"
                name="name"
                onChange={(e) =>
                  setname({ ...logindata, name: e.target.value })
                }
              />
            </div>
            <p>{nameError}</p>
            <div style={{ diplay: "flex", flexDirection: "row" }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div
                  style={{ display: "flex", marginLeft: "5%", marginTop: "2%" }}
                >
                  <label
                    for="exampleInputEmail1"
                    className="basi-jobtitle"
                    style={{ fontFamily: "Inter" }}
                  >
                    From
                  </label>
                  <span
                    className="required-sym"
                    style={{ marginTop: "1%" }}
                  ></span>
                  <label
                    for="exampleInputEmail1"
                    className="basi-jobtitle"
                    style={{ fontFamily: "Inter", marginLeft: "45%" }}
                  >
                    To
                  </label>
                  <span
                    className="required-sym"
                    style={{ marginTop: "1%" }}
                  ></span>
                </div>
                <div
                  style={{ display: "flex", flexDirection: "row" }}
                  className="timeoff__date"
                >
                  <input
                    id="dateRequired"
                    type="date"
                    name="dateRequired"
                    defaultValue={defaultValue}
                    style={{
                      width: "40%",
                      height: "40px",
                      marginLeft: "3.5%",
                    }}
                    className="timeoff-dat"
                  />
                  <input
                    id="dateRequired"
                    type="date"
                    name="dateRequired"
                    defaultValue={defaultValue}
                    style={{
                      width: "40%",
                      height: "40px",
                      marginLeft: "13%",
                    }}
                    className="timeoff-dat"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className="testing-btn"
            style={{ marginLeft: "0%", marginBottom: "5%", marginTop: "3%" }}
          >
            {moveto ? (
              <Link
                to="/Mytimeoff5"
                style={{ textDecoration: "none", color: "white" }}
              >
                <button className="testing-button">Confirm</button>
              </Link>
            ) : (
              <Link
                onClick={() => alert("Please Fill the valid Details")}
                style={{ textDecoration: "none", color: "white" }}
              >
                <button className="testing-button">Confirm</button>
              </Link>
            )}
            <Link
              to="/Mytimeoff5"
              style={{
                textDecoration: "none",
                color: "white",
                marginLeft: "5%",
              }}
            >
              <button className="testing-button"> Cancel </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Editholiday