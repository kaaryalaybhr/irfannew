<div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      overflow: "auto",
                      width: "max-content",
                    }}
                    className="dash-3"
                  >
                    <p className="dash-p" style={{ marginTop: "3%" }}>
                      CLOCK IN AND CLOCK OUT
                    </p>
                    <div className="dash-6">
                      <button  className="btn-dash">
                        IN
                      </button>
                      <div
                        id="time"
                        style={{
                          position: "absolute",
                          marginLeft: "35.7%",
                          marginTop: "29%",
                          fontSize: "12px",
                          fontWeight: "800",
                        }}
                      >
                        {hours} Hr : {minute} Min : {second} Sec
                      </div>
                      <img src={b} className="clock-img" />
                      <svg
                        width="250"
                        height="250"
                        style={{ marginLeft: "-2%" }}
                        className="svgs"
                      >
                        <circle
                          r="70"
                          cx="125"
                          cy="125"
                          className="track"
                        ></circle>

                        <circle
                          r="70" /*117139*/
                          cx="122"
                          cy="130"
                          className="progress"
                        ></circle>
                      </svg>
                      <button
                        
                        className="btn-dash-1" style={{ backgrounColor: "#003666" }}
                      >
                        OUT
                      </button>
                    </div>
                    <div
                      className="btn-dash-3"
                      style={{
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                      }}
                    >
                      <button
                        
                        className="btn-dash-2"
                        style={{ backgrounColor: "#003666" }}
                      >
                        BREAK TIME
                      </button>
                    </div>
                  </div>

                   //        const timer  = () => {
    //         second=second+1;
    //          console.log(second);
    //          let hours = Math.floor(second / 3600);
    //          let minss = Math.floor((second - hours * 3600) / 60);
    //          let secs = second % 60;
    //          let settime = document.getElementById("time");
    //          settime.innerText = `${hours} Hr : ${minss} Min`;
    //        }
    //        const stop = () => {
    //         let settime = document.getElementById("time");
    //          settime.innerText = `00 Hr : 00 Min`;
            
    //          clearInterval(timer);
            
    //        }
    // const start = () => {           
    //  let progressCircle = document.querySelector(".progress");
    //  let radius = progressCircle.r.baseVal.value;
    //  //circumference of a circle = 2πr;
    //  let circumference = radius * 2 * Math.PI;
    //  progressCircle.style.strokeDasharray = circumference;

    //  //0 to 100
    //  var datetime = new Date();
    //  var hrs = datetime.getHours();
    //  var min = datetime.getMinutes();
    //  var sec = datetime.getSeconds();
    //  setProgress(25);

    //  function setProgress(percent) {
    //    progressCircle.style.strokeDashoffset =
    //      circumference - (percent / 100) * circumference;
    //  }
    //  setInterval(timer, 1000); 
 
    // }