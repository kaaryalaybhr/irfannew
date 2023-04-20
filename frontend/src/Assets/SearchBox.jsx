import React, {useState} from "react";
import "./Style.css";
import searchbar from "./images/search_black_24dp 1.png";


function Seacrchbox(){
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
    return(
        <div onClick={showsearch} style={{marginTop:"1rem"}}>
                <img src={searchbar} alt="" style={{opacity: opac}} className="Search"/>
                <input type="Search" placeholder="Search" onClick={showicon} className="SearchBox"/>
        </div>
    );
}
export default Seacrchbox;