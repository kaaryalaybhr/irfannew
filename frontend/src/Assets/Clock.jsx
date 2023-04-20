// // import React, { useState, useEffect } from "react";

// // function Clock() {
// //   const [time, setTime] = useState(new Date());

// //   useEffect(() => {
// //     const interval = setInterval(() => setTime(new Date()), 1000);
// //     return () => clearInterval(interval);
// //   }, []);

// //   return <h1>{time.toLocaleTimeString()}</h1>;
// // }

// // export default Clock;

// import React, { useState, useEffect } from "react";

// function Clock() {
//   const [time, setTime] = useState(new Date());
//   const [clockedIn, setClockedIn] = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => setTime(new Date()), 1000);
//     return () => clearInterval(interval);
//   }, []);

//   function handleClockIn() {
//     setClockedIn(true);
//   }

//   function handleClockOut() {
//     setClockedIn(false);
//   }

//   return (
//     <div>
//       <h1>{time.toLocaleTimeString()}</h1>
//       {clockedIn ? (
//         <button onClick={handleClockOut}>Clock Out</button>
//       ) : (
//         <button onClick={handleClockIn}>Clock In</button>
//       )}
//     </div>
//   );
// }

// export default Clock;

// import { setSeconds } from "date-fns";
// import { startOfDay } from "date-fns";
// import { cleanData } from "jquery";
// import React, {useEffect, useState} from "react";

// const Timer =() =>{
//     const [seconds, setSeconds]= useState(0);
//     const [minutes, setMinutes]= useState(0);
//     const [hours,sethours]= useState(0);
//       const [clockedIn, setClockedIn] = useState(true);
//       function handleClockIn() {
//             setClockedIn(true);
//           }
        
//           function handleClockOut() {
//             setClockedIn(false);
//           }
        
// // var Timer;
// // useEffect(()=>{Timer= setInterval(()=>{
// //     setSeconds(seconds);
// // },)
// // return()=> startOfDay(timer);
// // });
// var timer;

 
//  const Clockin=()=>{
//     setSeconds(0);
//     setMinutes(0);
//     sethours(0);
//  }

//     useEffect(()=>{timer= setInterval(()=>{
//         setSeconds(seconds+1);
//         if(seconds===59){
//             setMinutes(minutes+1);
//             setSeconds(0);
//         }
//         if((minutes===59)&&(seconds===59)){
//             sethours(hours+1);
//             setMinutes(0);
//         }
//      }, 1000)
//      return ()=> clearInterval(timer);
//      });

//  function Break(){
//     clearInterval(timer);
//  }

//  return(
//     <div style={{justifyContent:"center", textAlign:"center"}}>
//         <button onClick={Clockin}>Clock In</button>
//             <h1>{hours<10?"0"+hours: hours}:{minutes<10? "0"+minutes: minutes}:{seconds<10?"0"+seconds:seconds}</h1>
//         <div>
//         {clockedIn ? (
//         <button onClick={()=>{
//             handleClockOut();
//             Break();
//         }}>Break In</button>
//       ) : (
//         <button onClick={handleClockIn}>Break Out</button>
//       )}
//         </div>
//     </div>
//  )
// }
// export default Timer;

// import React, { useState, useEffect } from 'react';

// function ClockInOut() {
//     // const [currentTime, setCurrentTime] = useState(new Date());
//     const [clockedIn, setClockedIn] = useState(false);
//     const [seconds, setSeconds]= useState(0);
//         const [minutes, setMinutes]= useState(0);
//         const [hours,sethours]= useState(0);
//     // useEffect(() => {
//     //     const intervalId = setInterval(() => {
//     //         setCurrentTime(new Date());
//     //     }, 1000);
//     //     return () => clearInterval(intervalId);
//     // }, []);
//     var timer;
//     const Clockin=()=>{
//             setSeconds(0);
//             setMinutes(0);
//             sethours(0);
//          }
        
//             useEffect(()=>{timer= setInterval(()=>{
//                 setSeconds(seconds+1);
//                 if(seconds===59){
//                     setMinutes(minutes+1);
//                     setSeconds(0);
//                 }
//                 if((minutes===59)&&(seconds===59)){
//                     sethours(hours+1);
//                     setMinutes(0);
//                 }
//              }, 1000)
//              return ()=> clearInterval(timer);
//              });
//     const handleClockIn = () => {
//         setClockedIn(true);
//     }

//     const handleClockOut = () => {
//         setClockedIn(false);
//     }

//     return (
//         <div>
//             <h1>{hours<10?"0"+hours: hours}:{minutes<10? "0"+minutes: minutes}:{seconds<10?"0"+seconds:seconds}</h1>
//             <div>Clocked In: {clockedIn ? 'Yes' : 'No'}</div>
//             <button onClick={handleClockIn}>Clock In</button>
//             <button onClick={handleClockOut}>Clock Out</button>
//         </div>
//     );
// }

// export default ClockInOut;
import React, { useState, useEffect } from 'react';

function ClockInOut() {
    const [timeClockedIn, setTimeClockedIn] = useState(0);
    const [clockedIn, setClockedIn] = useState(false);
    const [startTime, setStartTime] = useState(null);
    let intervalId;
    const [seconds, setSeconds]= useState(0);
    const [minutes, setMinutes]= useState(0);
    const [hours,sethours]= useState(0);
    const Clockin=()=>{
            setSeconds(0);
            setMinutes(0);
            sethours(0);
        }  
    useEffect(() => {
        if (clockedIn) {
            intervalId = setInterval(() => {
                setTimeClockedIn((timeClockedIn) => timeClockedIn + 1);
            }, 1000);
        } else {
            clearInterval(intervalId);
        }
        return () => clearInterval(intervalId);
    }, [clockedIn, timeClockedIn]);

    const handleClockIn = () => {
        setClockedIn(true);
        // setStartTime(new Date());
    }
    const handleClockOut = () => {
        setClockedIn(false);
    }
    return (
        <div style={{justifyConmtent:"center", textAlign:"center"}}>
            <div>Time Clocked In: {timeClockedIn} seconds</div>
            <div>Clocked In: {clockedIn ? 'Yes' : 'No'}</div>
            <div>Start Time: {startTime ? startTime.toLocaleString() : 'N/A'}</div>
            <button onClick={handleClockIn}>Clock In</button>
            <button onClick={handleClockOut}>Clock Out</button>
        </div>
    );
}

export default ClockInOut;

