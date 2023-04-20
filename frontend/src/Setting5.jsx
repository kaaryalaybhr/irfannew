import React, {useState} from "react";
import back from "./images/Ser.png";
import { Link } from "react-router-dom";


function Setting(){
    const [month, setmonth] = useState("GMT +05:30 Colombo");
    const storemonth = (h) => {
        setmonth(h);
      };

    return(
        <div>
            <div className="setting3-1">
                <div className="setting4-1">
                    <div style={{fontFamily:"gorditas", color :"#E0791B", justifyContent:"center", textAlign:"center"}}>
                        <p style={{marginTop:"0.5rem"}}>New Office</p>
                    </div>
                    <hr style={{width:"95%", marginLeft:"1.3rem", marginTop:"-0.5rem"}}/>
                    <div>
                        <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1rem"}}>Office Name <span style={{color:"red"}}>*</span> </p>                        
                    </div>
                    <div>
                        <input type="text" placeholder="Office Name" className="setting4-2"  />
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1.3rem"}}>Full Address <span style={{color:"red"}}>*</span> </p>                        
                        </div>
                        <div style={{marginLeft:"20.5rem"}}>
                            <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1.3rem"}}>Email Address</p>                        
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                        <input type="text" placeholder="Full Address" className="setting4-2" style={{width:"400px"}}  />
                        </div>
                        <div style={{marginLeft:"2rem"}}>
                        <input type="text" placeholder="Email Address" className="setting4-2" style={{width:"240px"}}  />
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1.3rem", width:"100px"}}>Country <span style={{color:"red"}}>*</span> </p>                        
                        </div>
                        <div style={{marginLeft:"6.5rem"}}>
                            <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1.3rem"}}>State/Province </p>                        
                        </div>
                        <div style={{marginLeft:"6rem"}}>
                            <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1.3rem"}}>City </p>                        
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                        <select id="country" name="country" className="setting4-2" style={{width:"200px"}}>
                                <option>Country</option>
                                <option value="AF">Afghanistan</option>
                                <option value="AM">Armenia</option>
                                <option value="AZ">Azerbaijan</option>
                                <option value="BH">Bahrain</option>
                                <option value="BD">Bangladesh</option>
                                <option value="BT">Bhutan</option>
                                <option value="IO">British Indian Ocean Territory</option>
                                <option value="BN">Brunei</option>
                                <option value="KH">Cambodia</option>
                                <option value="CN">China</option>
                                <option value="CX">Christmas Island</option>
                                <option value="CC">Cocos (Keeling) Islands</option>
                                <option value="CY">Cyprus</option>
                                <option value="GE">Georgia</option>
                                <option value="HK">Hong Kong</option>
                                <option value="IN">India</option>
                                <option value="ID">Indonesia</option>
                                <option value="IR">Iran</option>
                                <option value="IQ">Iraq</option>
                                <option value="IL">Israel</option>
                                <option value="JP">Japan</option>
                                <option value="JO">Jordan</option>
                                <option value="KZ">Kazakhstan</option>
                                <option value="KP">North Korea</option>
                                <option value="KR">South Korea</option>
                                <option value="KW">Kuwait</option>
                                <option value="KG">Kyrgyzstan</option>
                                <option value="LA">Laos</option>
                                <option value="LB">Lebanon</option>
                                <option value="MO">Macao</option>
                                <option value="MY">Malaysia</option>
                                <option value="MV">Maldives</option>
                                <option value="MN">Mongolia</option>
                                <option value="MM">Myanmar (Burma)</option>
                                <option value="NP">Nepal</option>
                                <option value="OM">Oman</option>
                                <option value="PK">Pakistan</option>
                                <option value="PS">Palestine</option>
                                <option value="PH">Philippines</option>
                                <option value="QA">Qatar</option>
                                <option value="RU">Russia</option>
                                <option value="SA">Saudi Arabia</option>
                                <option value="SG">Singapore</option>
                                <option value="LK">Sri Lanka</option>
                                <option value="SY">Syria</option>
                                <option value="TW">Taiwan</option>
                                <option value="TJ">Tajikistan</option>
                                <option value="TH">Thailand</option>
                                <option value="TL">Timor-Leste</option>
                                <option value="TR">Turkey</option>
                                <option value="TM">Turkmenistan</option>
                                <option value="AE">United Arab Emirates</option>
                                <option value="UZ">Uzbekistan</option>
                                <option value="VN">Vietnam</option>
                                <option value="YE">Yemen</option>
                            </select>
                        </div>
                        <div style={{marginLeft:"0.1rem"}}>
                            <select id="State" name="State" className="setting4-2" style={{width:"200px"}}>
                                    <option>State</option>
                                    <option value="AN">Andaman and Nicobar Islands</option>
                                    <option value="AP">Andhra Pradesh</option>
                                    <option value="AR">Arunachal Pradesh</option>
                                    <option value="AS">Assam</option>
                                    <option value="BR">Bihar</option>
                                    <option value="CH">Chandigarh</option>
                                    <option value="CT">Chhattisgarh</option>
                                    <option value="DN">Dadra and Nagar Haveli</option>
                                    <option value="DD">Daman and Diu</option>
                                    <option value="DL">Delhi</option>
                                    <option value="GA">Goa</option>
                                    <option value="GJ">Gujarat</option>
                                    <option value="HR">Haryana</option>
                                    <option value="HP">Himachal Pradesh</option>
                                    <option value="JK">Jammu and Kashmir</option>
                                    <option value="JH">Jharkhand</option>
                                    <option value="KA">Karnataka</option>
                                    <option value="KL">Kerala</option>
                                    <option value="LA">Ladakh</option>
                                    <option value="LD">Lakshadweep</option>
                                    <option value="MP">Madhya Pradesh</option>
                                    <option value="MH">Maharashtra</option>
                                    <option value="MN">Manipur</option>
                                    <option value="ML">Meghalaya</option>
                                    <option value="MZ">Mizoram</option>
                                    <option value="NL">Nagaland</option>
                                    <option value="OR">Odisha</option>
                                    <option value="PY">Puducherry</option>
                                    <option value="PB">Punjab</option>
                                    <option value="RJ">Rajasthan</option>
                                    <option value="SK">Sikkim</option>
                                    <option value="TN">Tamil Nadu</option>
                                    <option value="TG">Telangana</option>
                                    <option value="TR">Tripura</option>
                                    <option value="UP">Uttar Pradesh</option>
                                    <option value="UT">Uttarakhand</option>
                                    <option value="WB">West Bengal</option>
                            </select>
                        </div>
                        <div style={{marginLeft:"1rem"}}>
                        <select id="State" name="State" className="setting4-2" style={{width:"230px"}}>
                                <option value="">Select City</option>
                                <option value="Ambala">Ambala</option>
                                <option value="Asandh">Asandh</option>
                                <option value="Ateli Mandi">Ateli Mandi</option>
                                <option value="Bahadurgarh">Bahadurgarh</option>
                                <option value="Bara Uchana">Bara Uchana</option>
                                <option value="Barwala">Barwala</option>
                                <option value="Bawal">Bawal</option>
                                <option value="Beri Khas">Beri Khas</option>
                                <option value="Bhiwani">Bhiwani</option>
                                <option value="Bilaspur">Bilaspur</option>
                                <option value="Buriya">Buriya</option>
                                <option value="Charkhi Dadri">Charkhi Dadri</option>
                                <option value="Chhachhrauli">Chhachhrauli</option>
                                <option value="Dabwali">Dabwali</option>
                                <option value="Dharuhera">Dharuhera</option>
                                <option value="Ellenabad">Ellenabad</option>
                                <option value="Faridabad">Faridabad</option>
                                <option value="Faridabad District">Faridabad District</option>
                                <option value="Farrukhnagar">Farrukhnagar</option>
                                <option value="Fatehabad">Fatehabad</option>
                                <option value="Fatehabad District">Fatehabad District</option>
                                <option value="Firozpur Jhirka">Firozpur Jhirka</option>
                                <option value="Gharaunda">Gharaunda</option>
                                <option value="Gohana">Gohana</option>
                                <option value="Gorakhpur">Gorakhpur</option>
                                <option value="Gurgaon">Gurgaon</option>
                                <option value="Hansi">Hansi</option>
                                <option value="Hasanpur">Hasanpur</option>
                                <option value="Hisar">Hisar</option>
                                <option value="Hodal">Hodal</option>
                                <option value="Inda Chhoi">Inda Chhoi</option>
                                <option value="Indri">Indri</option>
                                <option value="Jagadhri">Jagadhri</option>
                                <option value="Jakhal">Jakhal</option>
                                <option value="Jhajjar">Jhajjar</option>
                                <option value="Jind">Jind</option>
                                <option value="Kaithal">Kaithal</option>
                                <option value="Kalanaur">Kalanaur</option>
                                <option value="Kalanwali">Kalanwali</option>
                                <option value="Kanina Khas">Kanina Khas</option>
                                <option value="Karnal">Karnal</option>
                                <option value="Kharkhauda">Kharkhauda</option>
                                <option value="Kheri Sampla">Kheri Sampla</option>
                                <option value="Kurukshetra">Kurukshetra</option>
                                <option value="Ladwa">Ladwa</option>
                                <option value="Loharu">Loharu</option>
                                <option value="Maham">Maham</option>
                                <option value="Mahendragarh">Mahendragarh</option>
                                <option value="Mandholi Kalan">Mandholi Kalan</option>
                                <option value="Mustafabad">Mustafabad</option>
                                <option value="Narayangarh">Narayangarh</option>
                                <option value="Narnaul">Narnaul</option>
                                <option value="Narnaund">Narnaund</option>
                                <option value="Narwana">Narwana</option>
                                <option value="Nilokheri">Nilokheri</option>
                                <option value="Nuh">Nuh</option>
                                <option value="Palwal">Palwal</option>
                                <option value="Panchkula">Panchkula</option>
                                <option value="Panipat">Panipat</option>
                                <option value="Pataudi">Pataudi</option>
                                <option value="Pehowa">Pehowa</option>
                                <option value="Pinjaur">Pinjaur</option>
                                <option value="Punahana">Punahana</option>
                                <option value="Pundri">Pundri</option>
                                <option value="Radaur">Radaur</option>
                                <option value="Rania">Rania</option>
                                <option value="Ratia">Ratia</option>
                                <option value="Rewari">Rewari</option>
                                <option value="Rewari District">Rewari District</option>
                                <option value="Rohtak">Rohtak</option>
                                <option value="Safidon">Safidon</option>
                                <option value="Samalkha">Samalkha</option>
                                <option value="Shadipur Julana">Shadipur Julana</option>
                                <option value="Shahabad">Shahabad</option>
                                <option value="Sirsa">Sirsa</option>
                                <option value="Sohna">Sohna</option>
                                <option value="Sonipat">Sonipat</option>
                                <option value="Taoru">Taoru</option>
                                <option value="Thanesar">Thanesar</option>
                                <option value="Tohana">Tohana</option>
                                <option value="Tosham">Tosham</option>
                                <option value="Uklana">Uklana</option>
                                <option value="Yamunanagar">Yamunanagar</option>
                            </select>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1.3rem", width:"100px"}}>Postal Code</p>                        
                        </div>
                        <div style={{marginLeft:"6rem"}}>
                            <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1.3rem"}}>Timezone </p>                        
                        </div>
                        <div style={{marginLeft:"12.3rem"}}>
                            <p style={{fontFamily:"inter", color :"#000000", marginLeft:"1.3rem", marginTop:"1.3rem"}}>Contact Number </p>                        
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div>
                            <input type="text" placeholder="Postal Code" className="setting4-2" style={{width:"200px"}}  />
                        </div>
                        <div style={{marginLeft:"0rem"}}>
                            <div
                                class="dropdown policy__dropdown"
                                style={{ marginTop: "-0.7%", marginLeft: "3%" }}
                                >
                                <button
                                    class="btn dropdown-toggle profile--new "
                                    type="button"
                                    id="dropdownMenu2"
                                    data-toggle="dropdown"
                                    aria-haspopup="true"
                                    aria-expanded="false"
                                    style={{
                                    marginTop: "1%",
                                    width: "18rem",
                                    paddingLeft: "0.5rem",
                                    fontFamily: "Inter",
                                    opacity: "0.5",
                                    }}
                                >
                                    {month}
                                </button>
                                <div
                                    class="dropdown-menu"
                                    aria-labelledby="dropdownMenu2"
                                    style={{marginTop:"31.9rem",
                                    marginLeft: "11.5rem",
                                    backgroundColor: "white",
                                    background:"transparent",
                                    overflowY:"scroll",
                                    height:'11rem'
                                    }}
                                >
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() =>
                                        storemonth("(GMT-12:00) International West")
                                    }
                                    >
                                    (GMT-12:00) International West
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() =>
                                        storemonth("(GMT-11:00) Midway Island")
                                    }
                                    >
                                    (GMT-11:00) Midway Island, Samoa
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() => storemonth("(GMT-10:00) Hawaii")}
                                    >
                                    (GMT-10:00) Hawaii
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() => storemonth("(GMT-09:00) Alaska")}
                                    >
                                    (GMT-09:00) Alaska
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() =>
                                        storemonth("(GMT-08:00) Pacific Time")
                                    }
                                    >
                                    (GMT-08:00) Pacific Time (US and Canada)
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() =>
                                        storemonth("(GMT-07:00) Mountain Time")
                                    }
                                    >
                                    (GMT-07:00) Mountain Time (US and Canada)
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() =>
                                        storemonth("(GMT-07:00) Chihuahua, La Paz,")
                                    }
                                    >
                                    (GMT-07:00) Chihuahua, La Paz, Mazatlan
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() => storemonth("(GMT-07:00) Arizona")}
                                    >
                                    (GMT-07:00) Arizona
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() =>
                                        storemonth("(GMT-06:00) Central Time")
                                    }
                                    >
                                    (GMT-06:00) Central Time (US and Canada)
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() => storemonth("(GMT-06:00) Saskatchewan")}
                                    >
                                    (GMT-06:00) Saskatchewan
                                    </button>
                                    <button
                                    class="dropdown-item timeoff--1"
                                    type="button"
                                    onClick={() =>
                                        storemonth(
                                        "(GMT-06:00) Guadalajara,"
                                        )
                                    }
                                    >
                                    (GMT-06:00) Guadalajara, Mexico City, Monterrey
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div style={{marginLeft:"0.1rem"}}>
                            <input type="text" placeholder="Contact Number" className="setting4-2" style={{width:"210px"}}  />
                        </div>
                    </div>
                    <div style={{display:'flex', flexDirection:"row"}}>
                        <div style={{marginTop:"3rem", marginLeft:"11rem"}}>
                            <Link to="/Setting2">
                                <button className="setting3-3">Confirm</button>
                            </Link>
                        </div>
                        <div style={{marginTop:"3rem",marginLeft:"14rem"}}>
                            <Link to="/Setting2">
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