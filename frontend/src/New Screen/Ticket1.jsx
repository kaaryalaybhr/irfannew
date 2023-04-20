import React from 'react'
import Header from "../Header";
import "./ticket.css";

export default function Ticket1() {
  return (
    <div>
        <Header />
        <div className='tic1'>
            <p className='tic2'>Submit A Ticket</p>  
            <hr />
            <p className='tic3'>Product or Category <br /> <span className='tic4'>With which product or category do you need help?</span> </p>
            <select className='tic5'>
                <option>Please Select Your Category</option>
                <option>option3</option>
                <option>option2</option>
            </select>
        </div>
    </div>
  )
}
