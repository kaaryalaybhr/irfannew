import React, {useState} from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";
import ellipse49 from './images/Ellipse 49.png';
import ellipse50 from './images/Ellipse 50.png'
import { Dropdown } from "react-bootstrap";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import DropdownItem from "react-bootstrap/esm/DropdownItem";
import  searchbar  from './images/search_black_24dp 1.png';
import circle1 from "./images/1202.png"
import check from './images/Mask_checklist.png'
import check1 from './images/check.png'
import circle from './images/1202.png'

function Setting(){
    const [checked1,setcheckded1]  = useState(false);
    const click = () => {
        {
            checked1 ? setcheckded1(false) : setcheckded1(true);
        }
}

    const [opac,setopac] = useState('10');
    const [data, setdata] = useState(true);

    const showsearch = () => {
        setopac('0.1')
    }
    const showicon = (e) => {
       
          
        if(data)
        { 
          setdata(false);
          
      }
        else
        { 
          setdata(true);
          setopac('10');
        }
   }

    const [image2, setimage2] = useState(ellipse49);
    const changes1 = (e) => {
        console.log(e);
        if(e=='1'){
            setimage2(ellipse49) 
            setimage21(ellipse50);
            setimage22(ellipse50);
          }
           if (e == "2") {
             setimage2(ellipse50);
             setimage21(ellipse49);
             setimage22(ellipse50);
           }
            if (e == "3") {
              setimage2(ellipse50);
              setimage21(ellipse50);
              setimage22(ellipse49);
            }
        };
        const [boots1, setboots1] = useState(false);
        const [image21, setimage21] = useState(ellipse50);
      
        const changes11 = () => {      
        };
        const [boots12, setboots12] = useState(false);
        const [image22, setimage22] = useState(ellipse50);
        const changes22 = () => {
        };
        const [data1, setdata1]= useState ("Select Field")
    return(
        <div>
            <div className="setting22-1">
                <div className="setting25-1">
                    <div style={{justifyContent:"center", textAlign:"center", fontFamily:"gorditas", color:"#E0791B", marginTop:"0.5rem"}}>
                        <p>Edit Group</p>
                    </div>
                    <hr style={{marginTop:"0.5rem"}}/>
                    <p style={{fontFamily:"inter", marginLeft:"2rem"}}>Group Name <span style={{color:"red"}}>*</span></p>
                    <input type="text" placeholder="Name" className="setting22-3" />
                    <p style={{fontFamily:"inter", marginLeft:"2rem", marginTop:"1rem"}}>Discription </p>
                    <textarea placeholder="Discription" className="setting25-2">
                    </textarea>
                    <p style={{fontFamily:"inter", marginLeft:"2rem", marginTop:"1rem"}}>Criteria </p>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <Link to="#" style={{textDecoration:"none", color:"#000000" ,fontSize:"12px"}}>
                            <div className="setting26-1">
                                    <img
                                    src={image2}
                                    name="1" style={{marginLeft:"0.2rem", marginTop:"0.6rem"}}
                                    onClick={(e) => changes1(e.target.name)} />
                                    <span style={{fontFamily:"inter", top:"0.5rem", position:"absolute"}}>Match all of the Criteria</span>
                            </div>
                        </Link>
                        <Link to="/Setting27" style={{textDecoration:"none", color:"#000000" ,fontSize:"12px"}}>
                            <div className="setting26-1">
                                    <img
                                    src={image21}
                                    name="1" style={{marginLeft:"0.2rem", marginTop:"0.6rem"}}
                                    onClick={(e) => changes1(e.target.name)} />
                                    <span style={{fontFamily:"inter", top:"0.5rem", position:"absolute"}}>Specific employees</span>
                            </div>
                        </Link>
                    </div>
                    <div className="setting26-2">
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div className="report-1" style={{marginLeft:"1.5rem", width:"105px", marginTop:"0.5rem"}}>
                                <p style={{marginTop:"0.5rem", color:"#003666"}}>Type</p>
                            </div>
                            <div className="report-1" style={{marginLeft:"1.5rem", width:"105px", marginTop:"0.5rem"}}>
                                <p style={{marginTop:"0.5rem", color:"#003666"}}>Field</p>
                            </div>
                            <div className="report-1" style={{marginLeft:"1.5rem", width:"105px", marginTop:"0.5rem"}}>
                                <p style={{marginTop:"0.5rem", color:"#003666"}}>Operator</p>
                            </div>
                            <div className="report-1" style={{marginLeft:"1.5rem", width:"105px", marginTop:"0.5rem"}}>
                                <p style={{marginTop:"0.5rem", color:"#003666"}}>Value</p>
                            </div>
                        </div>
                        <hr />
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{color:"#003666",fontFamily:"inter",fontWeight:"500", marginLeft:"2.5rem"}}>
                                <p>Meet ALL</p>
                            </div>
                            <div style={{marginLeft:"2.3rem", marginTop:"-0.7rem"}}>
                                <Dropdown>
                                    <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                        {data1}
                                    </DropdownToggle>
                                    <DropdownMenu style={{marginLeft:"6rem"}}>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                            <div style={{marginLeft:"1rem", marginTop:"-0.7rem"}}>
                                <Dropdown>
                                    <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                        {data1}
                                    </DropdownToggle>
                                    <DropdownMenu style={{marginLeft:"6rem"}}>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                            <div style={{marginLeft:"1.3rem", marginTop:"-0.7rem"}}>
                                <Dropdown>
                                    <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                        {data1}
                                    </DropdownToggle>
                                    <DropdownMenu style={{marginLeft:"6rem"}}>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                        </div>
                        <hr style={{marginTop:"-0.2rem"}}/>
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{color:"#003666",fontFamily:"inter",fontWeight:"500", marginLeft:"2.5rem"}}>
                                <p>Meet ANY</p>
                            </div>
                            <div style={{marginLeft:"2.3rem", marginTop:"-0.7rem"}}>
                                <Dropdown>
                                    <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                        {data1}
                                    </DropdownToggle>
                                    <DropdownMenu style={{marginLeft:"6rem"}}>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                            <div style={{marginLeft:"1rem", marginTop:"-0.7rem"}}>
                                <Dropdown>
                                    <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                        {data1}
                                    </DropdownToggle>
                                    <DropdownMenu style={{marginLeft:"6rem"}}>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                            <div style={{marginLeft:"1.3rem", marginTop:"-0.7rem"}}>
                                <Dropdown>
                                    <DropdownToggle className="dropdown__status" style={{width: "7rem", height:"1.7rem", fontSize:"10px"}}>
                                        {data1}
                                    </DropdownToggle>
                                    <DropdownMenu style={{marginLeft:"6rem"}}>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                        <DropdownItem>
                                        <div
                                            style={{ display: "flex" }}
                                            onClick={() => setdata1("Male")}>
                                            <h6 style={{ marginLeft: "5%", marginTop: "5%" }}>
                                            Male
                                            </h6>
                                        </div>
                                        </DropdownItem>
                                    </DropdownMenu>
                                </Dropdown>
                            </div>
                        </div>
                        <hr style={{marginTop:"-0.2rem"}}/>
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{color:"#003666",fontFamily:"inter",fontWeight:"500", marginLeft:"2.5rem"}}>
                                <p>Execpt For</p>
                            </div>
                            <div onClick={showsearch}>
                                <img
                                src={searchbar}
                                className="setting26-4"
                                style={{ opacity: opac}}/>
                                <input type="text" placeholder="Search" className="setting26-3" onClick={showicon}/>
                            </div>
                        </div>
                    </div>
                    <div style={{marginLeft:"2.5rem"}}>
                        <span style={{fontFamily:"inter", color:"#003666",fontSize:"11px", paddingLeft:"0.5rem"}}>Automatically add or remove employees that match these criteria, except for Resigned employees.</span>
                    </div>
                    <div
                    className="checklist_pic_1"
                    style={{ marginLeft: "3%", marginTop: "-1.4rem" }}
                    onClick={click}
                  >
                    {checked1 ? (
                      <>
                        {" "}
                        <img
                          src={circle1}
                          style={{ width: "22px", height: "22px" }}
                        />
                        <img
                          src={check}
                          style={{
                            marginLeft: "-1.1rem",
                            marginTop: "-0.25rem",
                            height: "12px",
                            width: "12px",
                          }}
                        />
                        <div style={{ marginLeft: "2.35rem" }}></div>
                      </>
                    ) : (
                      <>
                        {" "}
                        <img
                          src={circle}
                          style={{ width: "22px", height: "22px" }}
                        />
                        <div style={{ marginLeft: "2.35rem" }}></div>
                      </>
                    )}
                  </div>



                    <div style={{display:'flex', flexDirection:"row", marginBottom:"2rem"}}>
                        <div style={{marginTop:"2rem", marginLeft:"7rem", marginBottom:"2rem"}}>
                            <Link to="/Setting24">
                                <button className="setting3-3">Confirm</button>
                            </Link>
                        </div>
                        <div style={{marginTop:"2rem",marginLeft:"15rem"}}>
                            <Link to="/Setting24">
                                <button className="setting3-3">Cancel</button>
                            </Link>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    )
}
export default Setting;