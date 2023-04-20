import React from "react";
import "./Style.css";
import Checkbox from "./Checkbox.jsx";


function Box(){
    return(
        <div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Employees</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Manage Employees</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Hiring      Create a new employee profile, rehire a resigned one and send/resend invite.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Termination      Offboard an employee and cancel offboard.</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Checklists</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Onboarding    View onboarding employees and assign, edit checklists.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Offboarding    View offboarding employees and assign, edit checklists.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Settings          View, edit, delete on/offboarding templates.</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Import</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Employee Bulk Upload  Upload and import employee profiles</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Time Off</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Employee Time Off   View, cancel requests of all employees including resigned ones.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Time Off Settings</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"8rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Holidays   View, create, edit, copy, delete holidays</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"8rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Types        View, create, edit, activate, deactivate, delete types.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Import   Upload and import employee's time off.</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Attendance</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.1rem", fontFamily:"inter", color:"#003666", fontSize:"13px"}}>
                        <p>Employee Attendance  View, edit, approve, reject, revert, download attendance of all employees.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.1rem", fontFamily:"inter", color:"#003666", fontSize:"12.5px"}}>
                        <p>Settings View, edit attendance cycle, configure clock in/out, generate QR code and geofencing rule</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Payroll</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Employee Payroll   View, edit, close, download payroll of all employees.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Import   Upload and import employee's payroll.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Settings  View, edit payroll settings.</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Performance</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Manage Reviews   Manage and view all reviews that launched by admin and others.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"0.5rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"0.5rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Settings  View, edit, delete review templates, questionnaires, rating scales.</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Recrutiment</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Recruitment Management   View, create, edit, delete jobs and candidates.</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Subscription</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Subscription Management    View, manage current subscription.</p>
                    </div>
                </div>
            </div>
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Access Control</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Roles  View, create, edit, delete roles. Edit permissions & members.</p>
                    </div>
                </div>
            </div> 
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Payslip</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Upload and Send Payslip   Upload and send payslip.</p>
                    </div>
                </div>
            </div> 
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Reports</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Headcount   View report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Onboarding  View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Offboarding  View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Time Off Balance  View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Monthly Timekeeping  View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Recruitment Pipeline  View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Employee Turnover Rate  View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Time Off Schedule  View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Employee Data Reports</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"8rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Age Profile View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"8rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Gender Profile  View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"8rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Employee Birthday View, download report.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"8rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Employee Tenure  View, download report.</p>
                    </div>
                </div>
            </div> 
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>News</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>News  View, create, edit, publish, delete news.</p>
                    </div>
                </div>
            </div> 
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Company Documents</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Folder  Create, edit, delete folder.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Company Document  Upload, replace, delete company document.</p>
                    </div>
                </div>
            </div> 
            <p style={{color:"#e0791B", fontFamily:"gorditas", marginLeft:"2.5rem", marginTop:"0.5rem"}}>Settings</p>
            <div className="Asset">
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Company Info  View, edit company info.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Offices  View, create, edit, activate, deactivate, delete offices.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Departments  View, create, edit, activate, deactivate, delete departments.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Job Titles   View, create, edit, activate, deactivate, delete job titles.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Custom Fields  View, create, edit, delete custom fields.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Work Schedules  View, create, activate, deactivate work schedules.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Employee Groups  View, create, and update employee groups.</p>
                    </div>
                </div>
                <div style={{display:"flex", flexDirection:"row"}}>
                    <div style={{marginTop:"1rem", marginLeft:"2rem"}}>
                        <Checkbox />
                    </div>
                    <div style={{marginTop:"1rem", marginLeft:"0.5rem", fontFamily:"inter", color:"#003666"}}>
                        <p>Integrations  View, create, delete the integrations.</p>
                    </div>
                </div>
            </div> 
            
        </div>
    );
}




export default Box;