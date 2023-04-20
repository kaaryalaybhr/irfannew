import React, { createContext, useState } from "react";

const Input  = createContext();

function InputProvider({screen1}){
    const [inputdata, setInputdata] = useState('')
    return(
        <>
        <Input.Provider value={{ inputdata, setInputdata }}>
            {screen1}
        </Input.Provider>
        </>
    )
}