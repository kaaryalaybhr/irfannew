import React from 'react'
import { Link } from 'react-router-dom';
import circle from './images/Ellipse 63.png'
import './Recpublish.css';
import a from "./images/oo (1).png"
import b from "./images/oo (2).png"
import c from "./images/oo (3).png"
import d from "./images/oo (4).png"
import e from "./images/oo (5).png"
import f from "./images/oo (6).png"


function Recpublish() {
  return (
    <div className='up-back' >
      <div className="pub"style={{height:"350px"}}>
        <img
          src={circle}
          style={{ position: "absolute", left: "97.5%", top: "3%" }}
        />

        <img
          src={circle}
          style={{ position: "absolute", left: "1%", top: "3%" }}
        />
        <img
          src={circle}
          style={{ position: "absolute", left: "1%", top: "94%" }}
        />
        <img
          src={circle}
          style={{ position: "absolute", left: "97.5%", top: "94%" }}
        />
        <div className="head-pub">
          <p>Publish Job</p>
        </div>
        <div className="pu-line"></div>
        <div className="pub-content">
          <p className="pu-con">
            Your job's status will be "Publish". Only hiring team can edit.
            Candidate can view and apply the job on your career site. Do you
            want to proceed?
          </p>
        </div>
        <div style={{display:"flex", flexDirection:"row"}}>
          <div style={{marginLeft:"9.5rem", marginTop:"0.5rem", }}>
            <img src={a}  style={{width:"50px",}}/>
          </div>
          <div style={{marginLeft:"2rem", marginTop:"0.5rem", }}>
            <img src={b}  style={{width:"50px",}}/>
          </div>
          <div style={{marginLeft:"2rem", marginTop:"0.5rem", }}>
            <img src={c}  style={{width:"50px",}}/>
          </div>
          <div style={{marginLeft:"2rem", marginTop:"0.5rem", }}>
            <img src={d}  style={{width:"50px",}}/>
          </div>
          <div style={{marginLeft:"2rem", marginTop:"0.5rem", }}>
            <img src={e}  style={{width:"50px",}}/>
          </div>
          <div style={{marginLeft:"2rem", marginTop:"0.5rem", }}>
            <img src={f}  style={{width:"50px",}}/>
          </div>
          
        </div>
        <div style={{ display: "flex", marginTop:"-1rem" }}>
          <Link
            to="/RecrutimentPos"
            style={{
              textDecoration: "none",
              color: "white",
              marginTop: "4%",
              marginLeft: "18%",
            }}
          >
            <button className="org-btn">
              <span>Confirm</span>
            </button>
          </Link>

          <Link
            to="/Recrutiment"
            style={{
              textDecoration: "none",
              color: "white",
              marginTop: "4%",
              marginLeft: "4%",
            }}
          >
            <button className="org-btn">
              <span>Cancel</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Recpublish