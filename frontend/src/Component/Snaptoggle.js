// import { render } from "@testing-library/react";
import React from "react";
import './Snap.css';





function Snaptoggle(){
const st = {};

st.flap = document.querySelector('#flap');
st.toggle = document.querySelector('.toggle');

st.choice1 = document.querySelector('#choice1');
st.choice2 = document.querySelector('#choice2');

// st.flap.addEventListener('transitionend', () => {

//     if (st.choice1.checked) {
//         st.toggle.style.transform = 'rotateY(-15deg)';
//         setTimeout(() => st.toggle.style.transform = '', 400);
//     } else {
//         st.toggle.style.transform = 'rotateY(15deg)';
//         setTimeout(() => st.toggle.style.transform = '', 400);
//     }

// })

st.clickHandler = (e) => {

    if (e.target.tagName === 'LABEL') {
        setTimeout(() => {
            st.flap.children[0].textContent = e.target.textContent;
        }, 250);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    st.flap.children[0].textContent = st.choice2.nextElementSibling.textContent;
});

document.addEventListener('click', (e) => st.clickHandler(e));

    return(
        <div>
            <div className="container" style={{display:"flex"}}>

            <form className="toggle">

                <input type="radio" id="choice1" name="choice" value="creative" />
                <label for="choice1">HR</label>

                <input type="radio" id="choice2" name="choice" value="productive"/>
                <label for="choice2">Employee</label>

                <div id="flap"><span className="snap" style={{background:"#003666", color:"white"}}>HR</span></div>

            </form>
            </div>
        </div>
    )
}
export default Snaptoggle; 