/*import React from "react";
import {useState} from 'react';
import './News.css';
import Header from "./Header";
import { Container, Row, Col, Dropdown } from "react-bootstrap";
import searchbar from "./images/search_black_24dp 1.png";



function News(){
    const [data, setda] = useState(true);
    const [opac, seto] = useState("10");
 
    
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
        <div>
            <Header />
            <Container>
          <div onClick={shows} className="New-1">
            <div className="New-2" style={{ display: "flex" }}>
              <img
                src={searchbar}
                className="New-3"
                style={{ opacity: opac }}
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
              </Container>
        </div>

    )
}
export default News()*/