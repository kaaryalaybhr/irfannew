import React, {useState} from "react";
import { Dropdown } from "react-bootstrap";
import DropdownItem from "react-bootstrap/esm/DropdownItem";
import DropdownMenu from "react-bootstrap/esm/DropdownMenu";
import DropdownToggle from "react-bootstrap/esm/DropdownToggle";
import Header from "../../Header";
import searchbar from "../../images/search_black_24dp 1.png";
import "./Payroll.css";
import pay from "../../images/manage-employee2.png";
import pay1 from "../../images/202.png";
import {Container} from "react-bootstrap";
import { Link } from "react-router-dom";

const dropMenuData=[
    { stateData:'Contractor',name:'Contractor'},
    { stateData:'HR',name:'HR'},
    { stateData:'Developer',name:'Developer'},
]


function Payroll(){
    const [data, setdata] = useState(true);
    const [opac, setopac] = useState("10");
  
    const showsearch = () => {
        setopac("0.1");
      };
      const [data1, setdata1]=useState("All Employeement")
    return(
        <div>
            <Header  Payroll="true"/>
        <Container style={{marginLeft:"1rem"}}>
            <div style={{display:"flex", flexDirection:"row",}}>
                <div onClick={showsearch}>
                    <img src={searchbar} style={{ opacity: opac }} className="Pay1"/>
                    <input type="search" placeholder="Search"  className="Pay"/>
                </div>
                <div style={{marginTop:"0.5rem", marginLeft:"4rem"}}>
                    <Dropdown>
                        <DropdownToggle className="Pay2" id="dropdown-basic" >
                            {data1}
                        </DropdownToggle>
                        <DropdownMenu style={{ color: "black", marginLeft: "12rem"}}>
                        {dropMenuData.map((item,index)=>{
                            return(
                            <DropdownItem key={index} onClick={() => setdata1(`${item.stateData}`)} className="recruit__dropdown"href="#/action-1" style={{ color: item.name=='HR'?"red":"black" }}>
                           {item.name=='HR'?
                           (
                            <Link to={item.name=='HR'?'/del':'/home'}>
                            {item.name}
                            </Link>
                           )
                        :
                        
                        item.name
                        }
                           
                           </DropdownItem>
                            )
                        })}
                        </DropdownMenu>
                    </Dropdown>
                </div>
                <div>
                    <input type="date" className="pay3"/>
                </div>
                <div>
                    <input type="date" className="pay3"/>
                </div>
                <div className="bog" style={{marginLeft:"2rem"}}>
                    <Link>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                        <img src={pay}  className="bog-icon-2" style={{marginTop:"1rem", marginLeft:"0rem"}} />
                        </div>
                    </Link>
                </div>
                <div className="bog" style={{ backgroundColor: "#ffffff" }}>
                    <Link
                        to="/Employee12"
                        style={{ textDecoration: "none", ListStyle: "none" }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", marginLeft:"-2rem"}}>
                        <img src={pay1} className="bog-icon-2" style={{marginTop:"1rem", marginLeft:"-0.5rem"}}/>
                        </div>
                    </Link>
                </div>
            </div>
            <div style={{display:"flex", flexDirection:"row-reverse"}}>
                <div>
                    <button className="pay5">Close Payroll</button>
                </div>
                <div>
                    <button className="pay5" style={{marginRight:"1rem"}}>Export</button>
                </div>
            </div>
            <div className="pay6">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div>
                        <p className="pay7">Emp Name</p>
                    </div>
                    <div>
                        <p className="pay7">Total Days</p>
                    </div>
                    <div>
                        <p className="pay7">Regular</p>
                    </div>
                    <div>
                        <p className="pay7">Present Hours</p>
                    </div>
                    <div>
                        <p className="pay7">Holiday</p>
                    </div>
                    <div>
                        <p className="pay7">Absent</p>
                    </div>
                    <div>
                        <p className="pay7">Leave</p>
                    </div>
                    <div>
                        <p className="pay7">OT/H</p>
                    </div>
                    <div>
                        <p className="pay7">OT/D</p>
                    </div>
                    <div>
                        <p className="pay7">OFF/D</p>
                    </div>
                    <div>
                        <p className="pay7">Salary Days</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div className="pay9">
                        <p className="pay8">Mridul Bhatia</p>
                    </div>
                    <div className="pay9"style={{marginRight:"5.2rem"}}>
                        <p className="pay8">30 Days</p>
                    </div>
                    <div className="pay9" style={{marginRight:"5.2rem"}}>
                        <p className="pay8">20 Days</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"7.5rem"}}>
                        <p className="pay8">200.00</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">1</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">9</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{marginLeft:"2rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"10.3rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"21rem"}}>0</p>
                    </div>
                    <div>
                        <span className="pay8" style={{position:"absolute", left:"115rem", width:"100px"}}>20 Days</span>
                    </div>
                </div>
                <hr style={{width:"143%" , marginTop:"-0.3rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div className="pay9" style={{marginRight:"5.7rem"}}>
                        <p className="pay8">Irfan Khan</p>
                    </div>
                    <div className="pay9"style={{marginRight:"5.2rem"}}>
                        <p className="pay8">30 Days</p>
                    </div>
                    <div className="pay9" style={{marginRight:"5.2rem"}}>
                        <p className="pay8">20 Days</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"7.5rem"}}>
                        <p className="pay8">200.00</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">1</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">9</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{marginLeft:"2rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"10.3rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"21rem"}}>0</p>
                    </div>
                    <div>
                        <span className="pay8" style={{position:"absolute", left:"115rem", width:"100px"}}>20 Days</span>
                    </div>
                </div>
                <hr style={{width:"143%" , marginTop:"-0.3rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div className="pay9">
                        <p className="pay8">Mridul Bhatia</p>
                    </div>
                    <div className="pay9"style={{marginRight:"5.2rem"}}>
                        <p className="pay8">30 Days</p>
                    </div>
                    <div className="pay9" style={{marginRight:"5.2rem"}}>
                        <p className="pay8">20 Days</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"7.5rem"}}>
                        <p className="pay8">200.00</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">1</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">9</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{marginLeft:"2rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"10.3rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"21rem"}}>0</p>
                    </div>
                    <div>
                        <span className="pay8" style={{position:"absolute", left:"115rem", width:"100px"}}>20 Days</span>
                    </div>
                </div>
                <hr style={{width:"143%" , marginTop:"-0.3rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div className="pay9" style={{marginRight:"5.7rem"}}>
                        <p className="pay8">Irfan Khan</p>
                    </div>
                    <div className="pay9"style={{marginRight:"5.2rem"}}>
                        <p className="pay8">30 Days</p>
                    </div>
                    <div className="pay9" style={{marginRight:"5.2rem"}}>
                        <p className="pay8">20 Days</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"7.5rem"}}>
                        <p className="pay8">200.00</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">1</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">9</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{marginLeft:"2rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"10.3rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"21rem"}}>0</p>
                    </div>
                    <div>
                        <span className="pay8" style={{position:"absolute", left:"115rem", width:"100px"}}>20 Days</span>
                    </div>
                </div>
                <hr style={{width:"143%" , marginTop:"-0.3rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div className="pay9" style={{marginRight:"5.7rem"}}>
                        <p className="pay8">Irfan Khan</p>
                    </div>
                    <div className="pay9"style={{marginRight:"5.2rem"}}>
                        <p className="pay8">30 Days</p>
                    </div>
                    <div className="pay9" style={{marginRight:"5.2rem"}}>
                        <p className="pay8">20 Days</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"7.5rem"}}>
                        <p className="pay8">200.00</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">1</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">9</p>
                    </div>
                    <div className="pay9"  style={{marginRight:"8.5rem"}}>
                        <p className="pay8">0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{marginLeft:"2rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"10.3rem"}}>0</p>
                    </div>
                    <div>
                        <p className="pay8" style={{position:"relative", left:"21rem"}}>0</p>
                    </div>
                    <div>
                        <span className="pay8" style={{position:"absolute", left:"115rem", width:"100px"}}>20 Days</span>
                    </div>
                </div>
                <hr style={{width:"143%" , marginTop:"-0.3rem"}}/>
            </div>
        </Container>
        </div>
    );
}

export default Payroll;