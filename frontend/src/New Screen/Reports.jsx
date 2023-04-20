import React from "react";
import Header from "../Header";
import "./profile.css"
import Charts from "../Component/multilinechat";
import Charts1 from "../Component/multilinechat1";
import a from "../images/attendence.png";
import Radial from "../Component/radialchart";
import Calendar from "../Component/Calender";
import as from "../images/Mask group02151.png"
import {TimeOfBalance, data, TimeoffSchedule,MonthlyTimekeeping,RecruitmentPipeline,EmployeeDataReports} from "./Reportdata";

function Reports(){
    return(
        <div>
            <Header />
            <div style={{display:"flex", flexDirection:"row"}}>
                <div className="rew">
                    <div style={{display:"flex", flexDirection:"column"}}>
                        <div>
                            {data.map((item) => (
                            <p className="rew1">
                                {item.name}
                            </p>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="rew2">
                    <p className="rew3">Overview</p>
                    <div style={{display:"flex", flexDirection:"row"}}>
                        <div className="rew4">
                            <p className="rew5">Headcount(Point-in-time)</p>
                            <hr style={{marginTop:"-1rem"}}/>
                            <div style={{marginTop:"-5rem"}}>
                                <Radial />
                            </div>
                            <hr style={{marginTop:"-4rem"}}/>   
                            <div style={{position:"relative", display:"flex",flexDirection:"row"}}>
                                <div style={{width:"28rem",}}>
                                    <Calendar/>
                                </div>  
                                <div>
                                    <button className="rew8"style={{marginLeft:"-8rem"}}> <img src={as} alt="s" style={{marginRight:"0.5rem",width:"20px", marginLeft:"-0.5rem",marginTop:"-0.2rem"}} />Reports</button>
                                </div>            
                            </div>
                        </div>
                        <div className="rew4" style={{width:"37rem"}}>
                            <p className="rew5">Onboarding</p>
                                <hr style={{marginTop:"-1rem"}}/>
                                <div>
                                    <Charts />
                                </div>
                                <hr style={{marginTop:"-0.5rem"}}/>   
                            <div style={{position:"relative", display:"flex",flexDirection:"row"}}>
                                <div style={{width:"28rem",}}>
                                    <Calendar/>
                                </div>  
                                <div>
                                    <button className="rew8"style={{marginLeft:"0rem"}}> <img src={as} alt="s" style={{marginRight:"0.5rem",width:"20px", marginLeft:"-0.5rem",marginTop:"-0.2rem"}} />Reports</button>
                                </div>            
                            </div>
                        </div>
                    </div>
                    <div style={{display:"flex", flexDirection:"row", marginTop:"1rem"}}>
                        <div className="rew4" style={{width:"37rem"}}>
                            <p className="rew5">Time off Balance</p>
                            <hr style={{marginTop:"-1rem"}}/>
                            <div style={{display:"flex", flexDirection:"row"}}>
                                {TimeOfBalance.map((item)=>(
                                    <p className="rew6">{item.hr}</p>
                                ))}
                            </div>
                            <hr style={{marginTop:"-0.7rem"}} />
                           <div style={{display:"flex", flexDirection:"row"}}>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                        {TimeOfBalance.map((item)=>(
                                            <p className="rew7">{item.hr1}</p>
                                            
                                        ))}
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                        {TimeOfBalance.map((item)=>(
                                            <p className="rew7" style={{marginLeft:"0rem"}}>{item.hr2}</p>
                                            
                                        ))}
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                        {TimeOfBalance.map((item)=>(
                                            <p className="rew7" style={{marginLeft:"-0.2rem"}}>{item.hr2}</p>
                                            
                                        ))}
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                        {TimeOfBalance.map((item)=>(
                                            <p className="rew7" style={{marginLeft:"-0.2rem"}}>{item.hr3}</p>
                                            
                                        ))}
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                        {TimeOfBalance.map((item)=>(
                                            <p className="rew7" style={{marginLeft:"2rem"}}>{item.hr4}</p>
                                            
                                        ))}
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                        {TimeOfBalance.map((item)=>(
                                            <p className="rew7" style={{marginLeft:"4.5rem"}}>{item.hr5}</p>
                                            
                                        ))}
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                        {TimeOfBalance.map((item)=>(
                                            <p className="rew7" style={{marginLeft:"4rem"}}>{item.hr6}</p>
                                            
                                        ))}
                                </div>
                                <div style={{display:"flex", flexDirection:"column"}}>
                                        {TimeOfBalance.map((item)=>(
                                            <p className="rew7" style={{marginLeft:"4rem"}}>{item.hr7}</p>
                                            
                                        ))}
                                </div>
                            </div> 
                            <hr style={{marginTop:"-3rem"}}/>   
                            <div style={{position:"relative", display:"flex",flexDirection:"row"}}>
                                <div style={{width:"28rem",}}>
                                    <Calendar/>
                                </div>  
                                <div>
                                    <button className="rew8"style={{marginLeft:"0rem"}}> <img src={as} alt="s" style={{marginRight:"0.5rem",width:"20px", marginLeft:"-0.5rem",marginTop:"-0.2rem"}} />Reports</button>
                                </div>            
                            </div>
                                              
                        </div>
                        <div className="rew4">
                            <p className="rew5">Offboarding</p>
                                <hr style={{marginTop:"-1rem"}}/>
                                <div style={{marginLeft:"0rem" ,}}>
                                    <Charts1 />
                                </div>
                                <hr style={{marginTop:"-0.5rem"}}/>   
                            <div style={{position:"relative", display:"flex",flexDirection:"row"}}>
                                <div style={{width:"28rem",}}>
                                    <Calendar/>
                                </div>  
                                <div>
                                    <button className="rew8"style={{marginLeft:"-7rem"}}> <img src={as} alt="s" style={{marginRight:"0.5rem",width:"20px", marginLeft:"-0.5rem",marginTop:"-0.2rem"}} />Reports</button>
                                </div>            
                            </div>
                        </div>
                    </div>
                    {/* Recruitment Pipeline */}

                    <div className="rew4" style={{marginTop:"1rem",width:"69rem"}}>
                        <p className="rew5">Recruitment Pipeline</p>
                        <hr style={{marginTop:"-1rem"}}/>
                        <div style={{display:"flex", flexDirection:"row", marginLeft:"0rem"}}>
                            {RecruitmentPipeline.map((item)=>(
                                <p className="rew6" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px", marginLeft:"0.5rem"}}>{item.n}</p>
                            ))}
                        </div>
                        <hr style={{marginTop:"-0.7rem"}} />
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {RecruitmentPipeline.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"2rem" }}>{item.n1}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {MonthlyTimekeeping.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginLeft:"0.5rem", marginRight:"0.4rem",fontSize:"11px"}}>{item.n1}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px", marginLeft:"0rem"}}>{item.h3}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"0rem"}}>{item.h3}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {RecruitmentPipeline.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"1rem"}}>{item.n2}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {RecruitmentPipeline.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"0.7rem"}}>{item.n2}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {RecruitmentPipeline.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"0rem"}}>{item.n2}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {RecruitmentPipeline.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"0.5rem"}}>{item.n3}</p>
                                ))}
                            </div>
                        </div>
                        <hr style={{marginTop:"-4.5rem"}}/>   
                        <div style={{position:"relative", display:"flex",flexDirection:"row", marginTop:"-0.5rem"}}>
                            <div style={{width:"28rem",}}>
                                <Calendar/>
                            </div>  
                            <div>
                                <button className="rew8"style={{marginLeft:"32rem"}}> <img src={as} alt="s" style={{marginRight:"0.5rem",width:"20px", marginLeft:"-0.5rem",marginTop:"-0.2rem"}} />Reports</button>
                            </div>            
                        </div> 
                    </div>
                    
                    {/* Monthly Timekeeping */}

                    <div className="rew4" style={{marginTop:"1rem",width:"69rem"}}>
                        <p className="rew5">Monthly Timekeeping</p>
                        <hr style={{marginTop:"-1rem"}}/>
                        <div style={{display:"flex", flexDirection:"row", marginLeft:"1rem"}}>
                            {MonthlyTimekeeping.map((item)=>(
                                <p className="rew6" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px", marginLeft:"1rem"}}>{item.n}</p>
                            ))}
                        </div>
                        <hr style={{marginTop:"-0.7rem"}} />
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"2.8rem" }}>{item.h}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeOfBalance.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginLeft:"1.3rem", marginRight:"0.4rem",fontSize:"11px"}}>{item.hr2}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {MonthlyTimekeeping.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px", marginLeft:"2rem"}}>{item.n1}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeOfBalance.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"2.7rem"}}>{item.hr5}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeOfBalance.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"1rem"}}>{item.hr7}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {MonthlyTimekeeping.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"0.7rem"}}>{item.n2}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {MonthlyTimekeeping.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"1rem"}}>{item.n2}</p>
                                ))}
                            </div>
                        </div>
                        <hr style={{marginTop:"-4.5rem"}}/>   
                        <div style={{position:"relative", display:"flex",flexDirection:"row", marginTop:"-0.5rem"}}>
                            <div style={{width:"28rem",}}>
                                <Calendar/>
                            </div>  
                            <div>
                                <button className="rew8"style={{marginLeft:"32rem"}}> <img src={as} alt="s" style={{marginRight:"0.5rem",width:"20px", marginLeft:"-0.5rem",marginTop:"-0.2rem"}} />Reports</button>
                            </div>            
                        </div>
                    </div>
                                        {/* Time off Schedule */}
                                        <div className="rew4" style={{marginTop:"1rem",width:"69rem"}}>
                        <p className="rew5">Time off Schedule</p>
                        <hr style={{marginTop:"-1rem"}}/>
                        <div style={{display:"flex", flexDirection:"row"}}>
                            {TimeoffSchedule.map((item)=>(
                                <p className="rew6" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px"}}>{item.name}</p>
                            ))}
                        </div>
                        <hr style={{marginTop:"-0.7rem"}} />
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px"}}>{item.h}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginLeft:"-1.9rem", marginRight:"0.4rem",fontSize:"11px"}}>{item.h1}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px", marginLeft:"0.7rem"}}>{item.h2}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"0rem"}}>{item.h3}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"-0.5rem"}}>{item.h4}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"-1.9rem"}}>{item.h5}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"0.5rem"}}>{item.h6}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"-0.3rem"}}>{item.h7}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"-0.9rem"}}>{item.h8}</p>
                                ))}
                            </div>
                        </div>
                        <hr style={{marginTop:"-4.5rem"}}/>   
                        <div style={{position:"relative", display:"flex",flexDirection:"row", marginTop:"-0.5rem"}}>
                            <div style={{width:"28rem",}}>
                                <Calendar/>
                            </div>  
                            <div>
                                <button className="rew8"style={{marginLeft:"32rem"}}> <img src={as} alt="s" style={{marginRight:"0.5rem",width:"20px", marginLeft:"-0.5rem",marginTop:"-0.2rem"}} />Reports</button>
                            </div>            
                        </div>
                    </div>
                    {/* Employee Data Reports */}

                    <div className="rew4" style={{marginTop:"1rem",width:"69rem"}}>
                        <p className="rew5">Employee Data Reports </p>
                        <hr style={{marginTop:"-1rem"}}/>
                        <div style={{display:"flex", flexDirection:"row", marginLeft:"8rem"}}>
                            {EmployeeDataReports.map((item)=>(
                                <p className="rew6" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px", marginLeft:"0.5rem"}}>{item.n}</p>
                            ))}
                        </div>
                        <hr style={{marginTop:"-0.7rem"}} />
                        <div style={{display:"flex", flexDirection:"row"}}>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeOfBalance.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"9.5rem" }}>{item.hr1}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {EmployeeDataReports.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginLeft:"0rem", marginRight:"0.4rem",fontSize:"11px"}}>{item.n1}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {TimeoffSchedule.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px", marginLeft:"1.5rem"}}>{item.h3}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {MonthlyTimekeeping.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"2.5rem"}}>{item.n2}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {EmployeeDataReports.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"-1rem"}}>{item.n2}</p>
                                ))}
                            </div>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                {MonthlyTimekeeping.map((item)=>(
                                    <p className="rew7" style={{width:"8rem", marginRight:"0.4rem",fontSize:"11px",marginLeft:"0.7rem"}}>{item.n1}</p>
                                ))}
                            </div>
                        </div>
                        <hr style={{marginTop:"-4.5rem"}}/>   
                        <div style={{position:"relative", display:"flex",flexDirection:"row", marginTop:"-0.5rem"}}>
                            <div style={{width:"28rem",}}>
                                <Calendar/>
                            </div>  
                            <div>
                                <button className="rew8"style={{marginLeft:"32rem"}}> <img src={as} alt="s" style={{marginRight:"0.5rem",width:"20px", marginLeft:"-0.5rem",marginTop:"-0.2rem"}} />Reports</button>
                            </div>            
                        </div> 
                    </div>







                </div>
            </div>
        </div>
    )
}
export default Reports;