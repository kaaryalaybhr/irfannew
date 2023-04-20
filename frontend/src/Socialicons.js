import React from "react";
import "./Component/Snap.css";
import { IconName } from "react-icons/fa";


function Social(){

    return(
        <div>
            <ul>
                <li><a href="#"><i className="fab fa-facebook"  ></i></a></li>
                <li><a href="#"><i className="fab fa-twitter"  ></i></a></li>
                <li><a href="#"><i className="fab fa-google-plus-g"  ></i></a></li>
                <li><a href="#"><i className="fab fa-linkedin"  ></i></a></li>
                <li><a href="#"><i className="fab fa-instagram"  ></i></a></li>
            </ul>
        </div>
    );
}

export default Social();