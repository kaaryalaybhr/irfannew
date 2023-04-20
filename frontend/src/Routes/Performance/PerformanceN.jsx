import React, { useState } from "react";
import profileimg from "../../images/Ellipse 58.png";
import "../../Activity.css";
import backgroundimg from "../../images/Recruitment jobs page 3.png";

function ProfileNav() {
  const [name, setname] = useState("Vishal Kapoor");
  const [number, setnumber] = useState("989956727");
  const [email, setemail] = useState("VishalKapoor507@gmail");
  const [show, setShow] = useState(false);
  const [d, setd] = useState("Appiled");
  const showdata = (e) => {};

  return (
    <div className="pro-1">
      <div className="pro-2" style={{zIndex:"-1"}} >
        <div>
        <img
          src={profileimg}
          className="img-fluid pro-img"
          style={{ height: "115px", width: "115px", marginLeft:"2rem" }}
        />
         <div>
                <p className="pro-det" style={{marginLeft:"2.5rem", justifyContent:"center", textAlign:"center"}}>
                Rajwinder Singh
                </p>
        </div>
        </div>
      </div>
      
    </div>
  );
}

export default ProfileNav;
