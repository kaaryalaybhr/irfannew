import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import s from "../images/Mask group.png";
import 'react-datepicker/dist/react-datepicker.css';
import "./Snap.css";
import { format } from 'date-fns'; // import date-fns format function

const Calendar = () => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const handleImageClick = () => {
    setShowDatePicker(true);
  }

  const handleFromDateSelect = (date) => {
    setFromDate(date);
  }

  const handleToDateSelect = (date) => {
    setToDate(date);
  }

  const handleDoneClick = () => {
    setShowDatePicker(false);
  }
//   const from ={format(fromDate, 'dd/MM/yyyy')};
  return (
    <div>
      {!showDatePicker && (
        <div>
          <img
            src={s}
            alt="Image"
            onClick={handleImageClick}
            style={{ cursor: 'pointer', marginLeft:"1rem" }}
          />
        </div>
      )}
      {showDatePicker && (
        <div className='dxs'>
          <div>
            <label className='qwsw'>From:</label>
            <DatePicker
              selected={fromDate}
              onChange={handleFromDateSelect}
              dateFormat="dd/MM/yyyy"
              className='dx1s'
            />
          </div>
          <div>
            <label className='qwsw'>To:</label>
            <DatePicker
              selected={toDate}
              onChange={handleToDateSelect}
              dateFormat="dd/MM/yyyy"
              className='dx1s'
            />
          </div>
          <button onClick={handleDoneClick} className='rwre'>Done</button>
        </div>
      )}
      {fromDate && toDate && !showDatePicker && (
        <div className='sawqs'>
            <p> <span className='sawder'>{format(fromDate, 'dd/MM/yyyy')}</span> To <span className='sawder'>{format(toDate, 'dd/MM/yyyy')}</span></p>
        </div>
      )}
    </div>
  );
}

export default Calendar;
