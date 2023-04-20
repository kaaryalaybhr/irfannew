import React, { useState } from "react";
import "./ticket.css";
import Header from "../Header";
import ax from "../images/Ellipse 58.png";
import searchbar from "../images/search_black_24dp 1.png";
import a from "../images/aws.png";
import a1 from "../images/awe.png";
import a2 from "../images/awx.png";
import a12 from "../images/awy.png";
import a13 from "../images/awz.png";
import a14 from "../images/awz1.png";
import a3 from "../images/awg.png";
import a4 from "../images/awh.png";
import a5 from "../images/awi.png";
import a6 from "../images/awj.png";
import a7 from "../images/awp.png";
import a8 from "../images/awl.png";
import a9 from "../images/awqz.png";
import a10 from "../images/awn.png";
import a11 from "../images/awo.png";
import { Link } from "react-router-dom";


function App() {
  const [firstColumnData, setFirstColumnData] = useState([
    "item1"
  ]);
  const [secondColumnData, setSecondColumnData] = useState([
    "Second Column Item 1",
  ]);
  const [thirdColumnData, setThirdColumnData] = useState([
    "Third Column Item 1",
    "Third Column Item 2",
    "Third Column Item 3",
    "Third Column Item 3"
  ]);
  const [selectedFirstColumnItem, setSelectedFirstColumnItem] = useState(null);
  const [selectedSecondColumnItem, setSelectedSecondColumnItem] = useState(null);
  const [selectedThirdColumnItemIndex, setSelectedThirdColumnItemIndex] = useState(0);

  const handleFirstColumnItemClick = (item) => {
    setSelectedFirstColumnItem(item);
    setSelectedSecondColumnItem(null);
    setSelectedThirdColumnItemIndex(0);
  };

  const handleSecondColumnItemClick = (item) => {
    setSelectedSecondColumnItem(item);
    setSelectedThirdColumnItemIndex(0);
  };

  const handleLeftArrowClick = () => {
    if (selectedThirdColumnItemIndex > 0) {
      setSelectedThirdColumnItemIndex(selectedThirdColumnItemIndex - 1);
    }
  };

  const handleRightArrowClick = () => {
    if (selectedThirdColumnItemIndex < thirdColumnData.length - 1) {
      setSelectedThirdColumnItemIndex(selectedThirdColumnItemIndex + 1);
    }
  };
  const [data, setdata] = useState(true);
  const [opac, setopac] = useState("10");

  const showsearch = () => {
    setopac("0.1");
  };
  const showicon = (e) => {
      if (data) {
        setdata(false);
      } else {
        setdata(true);
        setopac("10");
      }
    };
  return (
    <div>
        <Header />
        <div className="gm1" style={{ display: "flex" }}>
      <div style={{ flex: 0.5 }}>
        <div style={{display:"flex", flexDirection:"row"}}>
            <div>
                <img src={ax} alt="logo" style={{width:"50px", marginTop:"3rem", marginLeft:"2rem"}}/>
            </div>
            <div>
                <p className="gm4">Mike Manson <br /> <span className="gm5"> iammike@gmail.com</span></p>
            </div>
        </div>
        {firstColumnData.map((item) => (
          <div key={item} onClick={() => handleFirstColumnItemClick(item)} >
            <div style={{display:"flex", flexDirection:"column", marginLeft:"-2rem"}} >
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div>
                        <p className="gm6" >  <img src={a5} alt="sa" style={{marginRight:"1rem",}} />All Contact</p>
                    </div>
                </div>  
                <div style={{display:"flex", flexDirection:"row", marginTop:"-2.5rem"}}>
                    <div>
                        <p className="gm6" style={{color:"#003666"}}> <img src={a} alt="sa" style={{marginRight:"1rem",}} />Favorites</p>
                    </div>
                </div>  
                <div style={{display:"flex", flexDirection:"row", marginTop:"-2.5rem"}}>
                    <div>
                        <p className="gm6" style={{color:"#003666"}}> <img src={a4} alt="sa" style={{marginRight:"1rem",}} />All Contact Lists</p>
                    </div>
                </div> 
                <div style={{display:"flex", flexDirection:"row", marginTop:"-2.5rem"}}>
                    <div>
                        <p className="gm6" style={{color:"#003666"}}> <img src={a1} alt="sa" style={{marginRight:"1rem",}} />Deleted</p>
                    </div>
                </div> 
                <div style={{display:"flex", flexDirection:"row", marginTop:"-2.5rem"}}>
                    <div>
                        <p className="gm6" style={{color:"#003666"}}> <img src={a3} alt="sa" style={{marginRight:"1rem",}} /> Groups</p>
                    </div>
                </div>  
                <div style={{display:"flex", flexDirection:"row", marginTop:"-2.5rem"}}>
                    <div>
                        <p className="gm6" style={{color:"#003666"}}> <img src={a6} alt="sa" style={{marginRight:"1rem",}} />Members</p>
                    </div>
                </div> 
                <div style={{display:"flex", flexDirection:"row", marginTop:"-2.5rem"}}>
                    <div>
                        <p className="gm6" style={{color:"#003666"}}> <img src={a6} alt="sa" style={{marginRight:"1rem",}} />Owners</p>
                    </div>
                </div>  
            </div>
          </div>
        ))}
        <div>
          <Link to="/gmail1">
            <button className="gm7">Contact</button>
          </Link>
        </div> 
      </div>
      <div className="gm2"style={{ flex: 1, cursor:"pointer" }}>
        <div onClick={showsearch}>
            <img src={searchbar} alt="" style={{opacity: opac}} className="gm9"/>
            <input type="Search" placeholder="Search" onClick={showicon} className="gm8"/>
        </div>
        {selectedFirstColumnItem &&
          secondColumnData.map((item) => (
            <div key={item} onClick={() => handleSecondColumnItemClick(item)} >
                <div style={{display:"flex", flexDirection:"row", marginTop:"2rem"}}>
                    <div>
                        <img src={ax} alt="s" style={{width:"50px", marginTop:"1rem", marginLeft:"2rem"}} />
                    </div>
                    <div>
                        <p className="gm10" style={{color:"#003666", marginTop:"2rem", marginLeft:"1rem"}}>Minnie Ramsey</p>
                    </div>
                </div>
                <hr  style={{width:"80%", marginLeft:"3rem"}}/>
                <div style={{display:"flex", flexDirection:"row", marginTop:"-0.5rem"}}>
                    <div>
                        <img src={ax} alt="s" style={{width:"50px", marginTop:"1rem", marginLeft:"2rem"}} />
                    </div>
                    <div>
                        <p className="gm10" style={{color:"#003666", marginTop:"2rem", marginLeft:"1rem"}}>Vernon Powell</p>
                    </div>
                </div>
                <hr  style={{width:"80%", marginLeft:"3rem"}}/>
                <div style={{display:"flex", flexDirection:"row", marginTop:"-0.5rem"}}>
                    <div>
                        <img src={ax} alt="s" style={{width:"50px", marginTop:"1rem", marginLeft:"2rem"}} />
                    </div>
                    <div>
                        <p className="gm10" style={{color:"#003666", marginTop:"2rem", marginLeft:"1rem"}}>Jared Long</p>
                    </div>
                </div>
                <hr  style={{width:"80%", marginLeft:"3rem"}}/>
                <div style={{display:"flex", flexDirection:"row", marginTop:"-0.5rem"}}>
                    <div>
                        <img src={ax} alt="s" style={{width:"50px", marginTop:"1rem", marginLeft:"2rem"}} />
                    </div>
                    <div>
                        <p className="gm10" style={{color:"#003666", marginTop:"2rem", marginLeft:"1rem"}}>Maude Ortiz</p>
                    </div>
                </div>
                <hr  style={{width:"80%", marginLeft:"3rem"}}/>
                <div style={{display:"flex", flexDirection:"row", marginTop:"-0.5rem"}}>
                    <div>
                        <img src={ax} alt="s" style={{width:"50px", marginTop:"1rem", marginLeft:"2rem"}} />
                    </div>
                    <div>
                        <p className="gm10" style={{color:"#003666", marginTop:"2rem", marginLeft:"1rem"}}>Logan Chavez</p>
                    </div>
                </div>
                <hr  style={{width:"80%", marginLeft:"3rem"}}/>
              
            </div>
          ))}
      </div>
      <div  className="gm3" style={{ flex: 1, position: "relative" }}>
        <div style={{display:"flex", flexDirection:"row",marginTop:"0.5rem" }}>
          <div>
            <img src={a13} alt="" style={{width:"20px", marginLeft:"0.5rem", cursor:"pointer"}} /> 
          </div>
          <div>
            <img src={a14} alt=""  style={{width:"20px", marginLeft:"0.5rem",cursor:"pointer" }} />
          </div>
          <div>
            <img src={a2} alt="" style={{width:"20px",  marginLeft:"0.5rem", cursor:"pointer"}} />
          </div>
          <div>
            <img src={a12} alt="" style={{width:"20px",marginLeft:"0.5rem",cursor:"pointer"}} />
          </div>

        </div>
        {selectedSecondColumnItem && (
          <>
            <div style={{ position: "absolute", left: "34rem", top: "0.5rem" }}>
              <button onClick={handleLeftArrowClick} disabled={selectedThirdColumnItemIndex === 0} style={{border:"none", background:"none"}}>
                {"<"}
              </button>
            </div>
            <div style={{ position: "absolute", right: "1rem", top: "0.5rem" }}>
              <button onClick={handleRightArrowClick} disabled={selectedThirdColumnItemIndex === thirdColumnData.length - 1}style={{border:"none", background:"none"}}>
                {">"}
              </button>
            </div>
            <div style={{ textAlign: "center", marginLeft:"26rem", marginTop:"-1.5rem" }}>
              {`${selectedThirdColumnItemIndex + 1}/${thirdColumnData.length}`}
            </div>
            <div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div>
                        <img src={ax} alt="logo" style={{width:"80px", marginTop:"2rem", marginLeft:"2rem"}}/>
                    </div>
                    <div>
                        <p className="gm11">Minnie Ramsey <br /> <span className="gm12">Update Profile</span></p>
                    </div>
                </div>
                <hr style={{width:"88%", marginLeft:"2rem"}}/>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div>
                        <p className="gm11" style={{fontSize:"12px", marginTop:"-0.5rem", marginLeft:"3rem"}}><img src={a8} alt="sa" style={{width:"25px", marginRight:"0.3rem", marginTop:"-0.5rem"}} /> Send Email</p>
                    </div>
                    <div>
                        <p className="gm11" style={{fontSize:"12px", marginTop:"-0.5rem", marginLeft:"19rem"}}><img src={a10} alt="sa" style={{width:"25px", marginRight:"0.3rem", marginTop:"-0.5rem"}} /> Start Chat</p>
                    </div>
                </div>
                <div>
                    <p className="gm11" style={{fontFamily:"inter", marginTop:"0.5rem", marginLeft:"2.5rem"}}>Contact Information</p>
                </div>
                <div style={{display:"flex", flexDirection:"row", marginLeft:"1rem"}}>
                    <div>
                        <p className="gm11" style={{fontSize:"12px", marginTop:"-0.5rem", marginLeft:"2rem"}}><img src={a8} alt="sa" style={{width:"25px", marginRight:"0.3rem", marginTop:"-0.5rem"}} />Email <br /> 
                        <span className="gm12" style={{fontSize:"12px", marginTop:"-1rem", marginLeft:"0.2rem"}}>Mridulbhatia311@gmail.com</span></p>
                    </div>
                    <div>
                        <p className="gm11" style={{fontSize:"12px", marginTop:"-0.5rem", marginLeft:"15rem"}}><img src={a11} alt="sa" style={{width:"25px", marginRight:"0.3rem", marginTop:"-0.5rem"}} />Mobile <br /> 
                        <span className="gm12" style={{fontSize:"12px", marginTop:"-1rem", marginLeft:"0.2rem"}}>+91-9811831052</span></p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row", marginLeft:"1rem"}}>
                    <div>
                        <p className="gm11" style={{fontSize:"12px", marginTop:"-0.5rem", marginLeft:"2rem"}}><img src={a7} alt="sa" style={{width:"25px", marginRight:"0.3rem", marginTop:"-0.5rem"}} />Category <br /> 
                        <span className="gm12" style={{fontSize:"12px", marginTop:"-1rem", marginLeft:"0.2rem"}}>Add Category</span></p>
                    </div>
                    <div>
                        <p className="gm11" style={{fontSize:"12px", marginTop:"-0.5rem", marginLeft:"20rem"}}> <img src={a9} alt="sa" style={{width:"25px", marginRight:"0.3rem", marginTop:"-0.5rem"}} />Notes <br /> 
                        <span className="gm12" style={{fontSize:"12px", marginTop:"-1rem", marginLeft:"0.2rem"}}>Add Your own notes here</span></p>
                    </div>
                </div>
              {/* {thirdColumnData[selectedThirdColumnItemIndex]} */}
            </div>
          </>
        )}
      </div>
    </div>
    </div>
  );
}

export default App;
