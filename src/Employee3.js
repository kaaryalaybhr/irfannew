import React,{useState,useEffect} from 'react'
import Form from "react-bootstrap/Form";
import Dropdown from "react-bootstrap/Dropdown";
import vector from './images/Vector5.png'
import add from './images/Additional Information.png'
import {Link} from 'react-router-dom'
import './Employee3.css'
import timeoffupload from "./images/timeoffupload.png"
import mytimeoff from "./images/my timeoff (2).png";
import dashblur from './images/dashblur.jpeg'
function NewProfile() {
  const [sdate, setDate] = useState();
  const [back, setback] = useState("none");
   const date = new Date();
   const futureDate = date.getDate() + 3;
   date.setDate(futureDate);
   const defaultValue = date.toLocaleDateString("en-CA");
  /* validation*/
  const initialValues = {
    name: "sklfjlsk dfjlsdk",
    emailaddress: "xyz@gmail.com",
    number: "123456789",
    lastname: "asdfg",
    skill: "",
    source: "",
    tag: "",
    cv: "",
    coverletter: "",
  };
  const [tagError, settagError] = useState("");
  const [lastnameError, setlastnameError] = useState("");
  const [skillError, setskillError] = useState("");
  const [sourceError, setsourceError] = useState("");
  const [cvError, setcvError] = useState("");
  const [value, setValue] = useState();
  const [logindata, setlogindata] = useState(initialValues);
  const [nameError, setnameError] = useState("");
  const [phoneError, setphoneError] = useState("");
  const [emailError, setemailError] = useState("");
  const [passwordError, setpasswordError] = useState("");
  const [moveto, setmoveto] = useState(false);
  const [moveto1, setmoveto1] = useState(false);
  const [moveto2, setmoveto2] = useState(false);
  const [moveto3, setmoveto3] = useState(true);
  const [moveto4, setmoveto4] = useState(false);

  const errorshows = () => {};
  const handleChange = (e) => {
    if (logindata.name == "sklfjlsk dfjlsdk") {
      setnameError("");
    } else {
      const userregex =
        /^[a-zA-Z0-9]([._ -](?![._ -])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;

      const regex = /^[a-zA-Z0-9]([. -](?![._-])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;
      const regexpassword =
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
      const phoneregex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/;

      if (!userregex.test(logindata.name)) {
        setnameError("Please Enter valid Name");
      } else {
        setnameError("");
        setmoveto2(true);
      }
    }
  };
  const setborder = () => {
    let k = document.getElementsByClassName("phoneInputInput");
    console.log(k);
    k.Style.border = "none";
  };

  useEffect(handleChange, [logindata]);

  const handleChange1 = (e) => {
    if (
      logindata.name == "sklfjlsk dfjlsdk" ||
      logindata.emailaddress == "xyz@gmail.com" ||
      logindata.lastname == "asdfg"
    ) {
    } else {
      const userregex =
        /^[a-zA-Z0-9]([. -](?![._-])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;

      const regex = /^[a-zA-Z0-9]([. -](?![._-])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;
      // const regexpassword =
      //   /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
      // const phoneregex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/;

      if (!userregex.test(logindata.name)) {
        setnameError("Please Enter valid Name");
        setmoveto2(false);
      } else {
        setnameError("");
        setmoveto2(true);
      }
      if (!regex.test(logindata.emailaddress)) {
        setemailError("Please Enter Valid Email Address");
        setmoveto(false);
      } else {
        setemailError("");
        setmoveto(true);
      }
      if (!userregex.test(logindata.lastname)) {
        setnameError("Please Enter valid lastName");
        setmoveto2(false);
      } else {
        setlastnameError("");
        setmoveto2(true);
      }
      console.log(logindata.emailaddress);
    }
  };
  useEffect(handleChange1, [logindata]);
  const handleChange2 = (e) => {
    if (
      logindata.name == "sklfjls kdfjlsdk" ||
      logindata.emailaddress == "xyz@gmail.com" 
       
    ) {
    } else {
      const userregex =
        /^[a-zA-Z0-9]([. -](?![._-])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;

      const regex = /^[a-zA-Z0-9]([. -](?![._-])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;
      const regexpassword =
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
      const phoneregex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/;

      if (!userregex.test(logindata.name)) {
        setnameError("Please Enter valid Name");
        setmoveto(false);
      } else {
        setnameError("");
        setmoveto(true);
      }
       if (!userregex.test(logindata.lastname)) {
        setlastnameError("Please Enter valid Name");
        setmoveto3(false);
      } else {
        setlastnameError("");
        setmoveto3(true);
      }
       if (!userregex.test(logindata.tag)) {
        settagError("Please Enter valid Name");
        setmoveto4(false);
      } else {
        settagError("");
        setmoveto4(true);
      }
      if (!userregex.test(logindata.lastname)) {
        setlastnameError("Please Enter Valid Email Address");
        setmoveto1(false);
      } else {
        setlastnameError("");
        setmoveto1(true);
      }
      if (!regex.test(logindata.emailaddress)) {
        setemailError("Please Enter Valid Email Address");
        setmoveto2(false);
      } else {
        setemailError("");
        setmoveto2(true);
      }
      let password1 = logindata.password;
      let k = 0,
        h = 0,
        r = 0,
        z = 0;
      for (const i in password1) {
        console.log(password1[i]);
        if (password1[i] >= "a") {
          if (password1[i] <= "z") {
            k++;
          } else {
            r++;
          }
        }
        if (password1[i] >= "A") {
          if (password1[i] <= "Z") {
            z++;
          } else {
            r++;
          }
        }
        if (password1[i] >= "0") {
          if (password1[i] <= "9") {
            h++;
          } else {
            r++;
          }
        }
      }
      if (k + r + z + h > 10) {
        if (k > 0) {
          if (r > 0) {
            if (z > 0) {
              if (h > 0) {
                setpasswordError("");
                setmoveto1(true);
              } else {
                setpasswordError("Please enter valid password");
                setmoveto1(false);
              }
            } else {
              setpasswordError("Please enter valid password");
              setmoveto1(false);
            }
          } else {
            setpasswordError("Please enter valid password");
            setmoveto1(false);
          }
        } else {
          setpasswordError("Please enter valid password");
          setmoveto1(false);
        }
      } else {
        setpasswordError("Please enter valid password");
        setmoveto1(false);
      }
    }
  };
  useEffect(handleChange2, [logindata]);
  const handleChange7 = (e) => {
    if (
      logindata.name == "sklfjlskdfjlsdk" ||
      logindata.emailaddress == "xyz@gmail.com" ||
      logindata.phonenumber == "123456789" ||
      logindata.password == "Uzumaki@2002"
    ) {
    } else {
      console.log(logindata);
      const userregex =
        /^[a-zA-Z0-9]([._-](?![._-])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;

      const regex = /^[a-zA-Z0-9]([. -](?![._-])|[a-zA-Z0-9]){3,18}[a-zA-Z0-9]$/;
      const regexpassword =
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
      const phoneregex =
        /(\+\d{1,3}\s?)?((\(\d{3}\)\s?)|(\d{3})(\s|-?))(\d{3}(\s|-?))(\d{4})(\s?(([E|e]xt[:|.|]?)|x|X)(\s?\d+))?/g;

      if (!phoneregex.test(logindata.phonenumber)) {
        setphoneError("Please Enter valid PhoneNumber");
        setmoveto3(false);
      } else {
        setphoneError("");
        setmoveto3(true);
      }
      if (!userregex.test(logindata.name)) {
        setnameError("Please Enter valid Name");
        setmoveto2(false);
      } else {
        setnameError("");
        setmoveto2(true);
      }
      if (!regex.test(logindata.emailaddress)) {
        setemailError("Please Enter Valid Email Address");
        setmoveto(false);
      } else {
        setemailError("");
        setmoveto(true);
      }
      let password1 = logindata.password;
      let k = 0,
        h = 0,
        r = 0,
        z = 0;
      for (const i in password1) {
        console.log(password1[i]);
        if (password1[i] >= "a") {
          if (password1[i] <= "z") {
            k++;
          } else {
            r++;
          }
        }
        if (password1[i] >= "A") {
          if (password1[i] <= "Z") {
            z++;
          } else {
            r++;
          }
        }
        if (password1[i] >= "0") {
          if (password1[i] <= "9") {
            h++;
          } else {
            r++;
          }
        }
      }
      if (k + r + z + h > 10) {
        if (k > 0) {
          if (r > 0) {
            if (z > 0) {
              if (h > 0) {
                setpasswordError("");
                setmoveto1(true);
              } else {
                setpasswordError("Please enter valid password");
                setmoveto1(false);
              }
            } else {
              setpasswordError("Please enter valid password");
              setmoveto1(false);
            }
          } else {
            setpasswordError("Please enter valid password");
            setmoveto1(false);
          }
        } else {
          setpasswordError("Please enter valid password");
          setmoveto1(false);
        }
      } else {
        setpasswordError("Please enter valid password");
        setmoveto1(false);
      }
      console.log(logindata);
    }
  };
  useEffect(handleChange7, [logindata]);
  const checking = () => {
    moveto4 ? setmoveto4(false) : setmoveto4(true);
    console.log(moveto4);
  };
  const [passwordShown, setPasswordShown] = useState(false);
  const togglePasswordVisiblity = () => {
    setPasswordShown(passwordShown ? false : true);
  };
  const handleChange3 = (e) => {
    const { name, value } = e.target;
    setlogindata({ ...logindata, [name]: value });
    console.log(logindata);
    const userregex = /^[a-zA-Z0-9]+([._]?[a-zA-Z0-9]+)*$/;

    const regex = /^[a-zA-Z0-9]+@(?:[a-zA-Z0-7]+.)+[A-Za-z]+$/;
    const regexpassword =
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
    const phoneregex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/;

    if (!phoneregex.test(logindata.number)) {
      setphoneError("Please Enter valid PhoneNumber");
      setmoveto3(false);
    } else {
      setphoneError("");
      setmoveto3(true);
    }
    if (!userregex.test(logindata.name)) {
      setnameError("Please Enter valid Name");
      setmoveto(true);
    } else {
      setnameError("");
      setmoveto(false);
    }
    if (!userregex.test(logindata.lastname)) {
      setlastnameError("Please Enter Valid Email Address");
      setmoveto1(false);
    } else {
      setlastnameError("");
      setmoveto1(true);
    }
    if (!regex.test(logindata.emailaddress)) {
      setemailError("Please Enter Valid Email Address");
      setmoveto2(false);
    } else {
      setemailError("");
      setmoveto2(true);
    }

    if (!regex.test(logindata.skill)) {
      setskillError("Please Enter Valid Email Address");
      setmoveto2(false);
    } else {
      setskillError("");
      setmoveto2(true);
    }
  };

  const handleChange5 = (e) => {
    const { name, value } = e.target;
    setlogindata({ ...logindata, [name]: value });
    console.log(logindata);
    const userregex = /^[a-zA-Z0-9]+([._]?[a-zA-Z0-9]+)*$/;

    const regex = /^[a-zA-Z0-9]+@(?:[a-zA-Z0-7]+.)+[A-Za-z]+$/;
    const regexpassword =
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
    const phoneregex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/;

    if (!phoneregex.test(logindata.number)) {
      setphoneError("Please Enter valid PhoneNumber");
      setmoveto3(false);
    } else {
      setphoneError("");
      setmoveto3(true);
    }
    if (!userregex.test(logindata.name)) {
      setnameError("Please Enter valid Name");
      setmoveto(true);
    } else {
      setnameError("");
      setmoveto(false);
    }
    if (!userregex.test(logindata.lastname)) {
      setlastnameError("Please Enter Valid Email Address");
      setmoveto1(false);
    } else {
      setlastnameError("");
      setmoveto1(true);
    }
    if (!regex.test(logindata.emailaddress)) {
      setemailError("Please Enter Valid Email Address");
      setmoveto2(false);
    } else {
      setemailError("");
      setmoveto2(true);
    }

    if (!userregex.test(logindata.skill)) {
      setskillError("Please Enter Valid Skill Address");
      setmoveto2(false);
    } else {
      setskillError("");
      setmoveto2(true);
    }
  };

  const handleChange6 = (e) => {
    const { name, value } = e.target;
    setlogindata({ ...logindata, [name]: value });
    console.log(logindata);
    const userregex = /^[a-zA-Z0-9]+([._]?[a-zA-Z0-9]+)*$/;

    const regex = /^[a-zA-Z0-9]+@(?:[a-zA-Z0-7]+.)+[A-Za-z]+$/;
    const regexpassword =
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
    const phoneregex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}$/;

    if (!phoneregex.test(logindata.number)) {
      setphoneError("Please Enter valid PhoneNumber");
      setmoveto3(false);
    } else {
      setphoneError("");
      setmoveto3(true);
    }
    if (!userregex.test(logindata.name)) {
      setnameError("Please Enter valid Name");
      setmoveto(true);
    } else {
      setnameError("");
      setmoveto(false);
    }
    if (!userregex.test(logindata.lastname)) {
      setlastnameError("Please Enter Valid Email Address");
      setmoveto1(false);
    } else {
      setlastnameError("");
      setmoveto1(true);
    }
    if (!regex.test(logindata.emailaddress)) {
      setemailError("Please Enter Valid Email Address");
      setmoveto2(false);
    } else {
      setemailError("");
      setmoveto2(true);
    }

    if (!userregex.test(logindata.skill)) {
      setskillError("Please Enter Valid Skill Address");
      setmoveto2(false);
    } else {
      setskillError("");
      setmoveto2(true);
    }
    if (!userregex.test(logindata.source)) {
      setsourceError("Please Enter Valid Source Address");
      setmoveto2(false);
    } else {
      setsourceError("");
      setmoveto2(true);
    }
    if (!userregex.test(logindata.tag)) {
      settagError("Please Enter Valid Tag Address");
      setmoveto2(false);
    } else {
      settagError("");
      setmoveto2(true);
    }
  };

  /*validations*/

  return (
    <div style={{ overflow: "hidden" }} className="upload-back1">
      <div>
        <div className="n">
          <div style={{ marginTop: "2%" }}>
            <p className="ne1">OFFBOARD EMPLOYEE</p>
            <hr />
          </div>
          <div className="ro" style={{ width: "100%" }}>
            <div>
              <label>Employee</label>
              <span className="required-sym"></span>
            </div>
            <div>
              <input
                placeholder="Employee"
                type="Employee"
                className="b"
                style={{
                  marginLeft: "47%",
                  marginTop: "2%",
                  paddingLeft: "10%",
                }}
                name="name"
                onChange={(e) => {
                  setlogindata({ ...logindata, name: e.target.value });
                }}
              />
              <p>{nameError}</p>
            </div>
          </div>
          <div className="ro">
            <div>
              <label>Last Working Date</label>
              <span className="required-sym"></span>
            </div>
            <div>
              <input
                id="dateRequired"
                type="date"
                name="dateRequired"
                defaultValue={defaultValue}
                className="timeoff-datei"
              />
              <p>{lastnameError}</p>
            </div>
          </div>
          <div className="ro">
            <div>
              <label>Reason of Leaving</label>
              <span className="required-sym"></span>
            </div>
            <div>
              <input
                placeholder="Reason of Leaving"
                type="Employee"
                className="b"
                style={{
                  marginLeft: "18%",
                  marginTop: "2%",
                  paddingLeft: "10%",
                }}
                name="emailaddress"
                onChange={(e) => {
                  setlogindata({ ...logindata, emailaddress: e.target.value });
                }}
              />
              <p>{tagError}</p>
            </div>
          </div>
          <div className="ro">
            <div>
              <label>
                <span style={{ margintop: "10%" }}>Manager Reassignment</span>
              </label>
            </div>
            <div>
              <input
                placeholder="Line Manager"
                type="Employee"
                className="b"
                style={{
                  marginLeft: "6%",
                  marginTop: "2%",
                  paddingLeft: "10%",
                }}
                name="tag"
                onChange={(e) => {
                  setlogindata({ ...logindata, tag: e.target.value });
                }}
              />
            </div>
          </div>
          <div className="ro">
            <div>
              <label>Note</label>
              <span className="required-sym"></span>
            </div>
            <div>
              <textarea
                id="freeform"
                name="freeform"
                className="bas-txt-upload"
                style={{ marginLeft: "50%", height: "20vh", width: "17.5em" }}
              ></textarea>
            </div>
          </div>
          <div className="w">
            <span>
              Employee’s account is auto deactivated on last working date.
              <br />
              Offboarding will delete all tasks, progress, information and files
              of an IN PROGRESS onboarding checklist (if any).
            </span>
          </div>
          <div
            className="re"
            style={{ marginLeft: "17%", paddingBottom: "5%" }}
          >
            {" "}
            {moveto && moveto1 ? (
              <Link
                to="/Employee1"
                style={{ textDecoration: "none", color: "white" }}
              >
                <button
                  className="rej"
                  style={{ borderRadius: "10px", border: "none" }}
                >
                  Save
                </button>
              </Link>
            ) : (
              <Link
                to="/Employee1"
                style={{ textDecoration: "none", color: "white" }}
              >
                <button
                  className="rej"
                  style={{ borderRadius: "10px", border: "none" }}
                >
                  Save
                </button>
              </Link>
            )}
            <Link
              to="/Employee1"
              style={{ textDecoration: "none", color: "white" }}
            >
              <button
                className="rej"
                style={{
                  borderRadius: "10px",
                  marginLeft: "5%",
                  border: "none",
                }}
              >
                Cancel
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewProfile