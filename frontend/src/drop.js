import React, { Component } from 'react';
import './drop.css';
import { ReactDOM } from 'react';
import { Link } from 'react-router-dom';
export default class AppDragDropDemo extends Component {
    state = {        
        tasks: [{name:"Vishal",
                 category:"wip", 
                 bgcolor: "yellow"},  
                {name:"Ram", 
                 category:"wip", 
                 bgcolor:"pink"},  
                {name:"Amit", 
                 category:"complete", 
                 bgcolor:"skyblue"}, 
                 {name:"Mridul", 
                 category:"Incomplete", 
                 bgcolor:"skyblue"} ,          
                ]
            }
    

            onDragStart = (ev, id) => {
                console.log ('dragstart:', id);
                ev.dataTransfer.setData("id", id);
            }
            onDragOver = (ev) => {
                ev.preventDefault();
            }
            onDrop = (ev, cat) => {
                let id = ev.dataTransfer.getData("id");
                let tasks = this.state.tasks.filter((task) => {
                    if (task.name == id){
                        task.category = cat;
                    }
                    return task;
                });
                this.setState({
                    ...this.state,
                    tasks
                });
            }
            
  render () {
    
    var tasks = { wip: [], 
        complete: [],
        Incomplete: [],
        Screening: [],
         Interview: [], 
         offer: [], 
         reject: [],       
        }         
        this.state.tasks.forEach ((t) => {               
            tasks[t.category].push(
            <div key={t.name}                     
            onDragStart={(e)=>this.onDragStart(e, t.name)}                    
            draggable                    
            className="draggable"                    
            style={{backgroundColor: "#FFF",}}>                       
            {t.name}                
            </div>); 
        });
        function handleDrop() {
            // Navigate to the next page using window.location.href
            window.location.href = `/offer`;
          }
    return (
        <div>
            <div className="container-drag">
                <div style={{display:"flex", flexDirection:"row"}}>               
                <div className="wip" 
                 onDragOver={(e)=>this.onDragOver(e)}                  
                 onDrop={(e)=>this.onDrop(e, "wip")}>                    
                <span className="task-header">Applied</span>  
                <Link to="/common" style={{textDecoration:"none"}}>                                                        
                {tasks.wip}  
                </Link>              
                </div>                
                <div className="droppable"
                onDragOver={(e)=>this.onDragOver(e)}                  
                onDrop={(e)=>this.onDrop(e, "complete")} >                      
                <span className="task-header">Rejected</span>
                <Link to="/rejected" style={{textDecoration:"none"}}>                                      
                {tasks.complete}        
                </Link>        
                </div>  
                <div className="new"
                onDragOver={(e)=>this.onDragOver(e)}                  
                onDrop={(e)=>this.onDrop(e, "Incomplete")} >                      
                <span className="task-header">Screening</span>                     
                {tasks.Incomplete}                
                </div>
                <div className="new1"
                onDragOver={(e)=>this.onDragOver(e)}                  
                onDrop={(e)=>this.onDrop(e, "Screening")} >                      
                <span className="task-header">1st Interview</span>                     
                {tasks.Screening}                
                </div> 
                <div className="new1"
                onDragOver={(e)=>this.onDragOver(e)}                  
                onDrop={(e)=>this.onDrop(e, "Interview")} >                      
                <span className="task-header">2st Interview</span>                     
                {tasks.Interview}                
                </div> 
                <div className="new1"
                onDragOver={(e)=>this.onDragOver(e)}                  
                // onDrop={(e)=>this.onDrop(e, "offer")}> 
                onDrop={handleDrop}  >                   
                <span className="task-header">Offered</span> 
                <Link to="/offer" style={{textDecoration:"none"}}>          
                {tasks.offer}              
                </Link>  
                </div> 
                <div className="new1"
                onDragOver={(e)=>this.onDragOver(e)}                  
                onDrop={(e)=>this.onDrop(e, "reject")} >                      
                <span className="task-header">Hired</span>                     
                {tasks.reject}                
                </div>              
 </div>
 </div>   
    </div>
    );
}
}

