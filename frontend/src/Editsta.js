import React, { useState } from "react";
import {Link} from 'react-router-dom'
import './Resume.css'

function Editsta() {
  const [style, setStyle] = useState("flex");
  const [value,setvalue] = useState("Screening")
  const clickbtn = () => {
    setStyle("flex");
  };
  const clickbtnn = () => {
    setStyle("none");
  };
  return (
    <div className="upload-back">
      <div className="testing-App" style={{ display: style }}>
        <div className="testing-content11">
          <p className="testing-p">Edit Stage</p>
          <hr />
          <input
            type="text"
            name="screening"
            value={value}
            onChange={(e) => {
              setvalue(e.target.value)
            }}
            className="testing-input1"
          />

          <div className="testing-btn1">
          <Link
                to="/Hire"
                style={{ textDecoration: "none", color: "white" }}
              >
            <button className="testing-button00">
             
                Confirm
            </button>
            </Link>
            <Link
                to="/Hire"
                style={{ textDecoration: "none", color: "white" }}
              >
            <button className="testing-button00">
              {" "}
             
                Cancel
              {" "}
            </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Editsta;
