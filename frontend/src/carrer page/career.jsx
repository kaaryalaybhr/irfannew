import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import logo from "../images/logo 1.png";
import "./career.css";
import Data from "./data";
import Dat from "./dat";

function Career(){
    const placeholdera = [
        {placeholder:"Search"},{placeholder:"Location"},{placeholder:"Job Type"}, {placeholder:"Salary Range"}
    ] 
    const input = ()=>{
        return(
            <div style={{display:"flex", flexDirection:"row", marginLeft:"0rem"}}>
                <div><input type="Search" placeholder="Search" className="carrer1" /></div>
                <div><input type="Search" placeholder="Location" className="carrer1" style={{marginLeft:"2rem", width:"15rem"}}/></div>
                <div><input type="Search" placeholder="Job Type" className="carrer1" style={{marginLeft:"2rem", width:"15rem"}}/></div>
                <div><input type="Search" placeholder="Salary Range" className="carrer1" style={{marginLeft:"2rem", width:"15rem"}}/></div>
            </div>
        )
    } 
    return(
        <div>
            <Container>
                <Row>
                    <Col>
                        <div>
                            <img src={logo} className="logo" />
                        </div>
                        <div>
                            <p className="Find">Find a Right Job</p>
                            <hr className="ln" />
                        </div>
                    </Col>
                </Row>
                <div style={{display:"flex", flexDirection:"row", marginLeft:"-6rem"}}>
                    {input()}
                    <div><button className="carrer2">Find Job</button></div>
                </div>
                <Row>
                    <Col>
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div className="carrer3">
                                <Data />
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                 <Dat />
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}
export default Career;