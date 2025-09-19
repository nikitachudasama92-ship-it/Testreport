import { Button } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
function Home(){
    let navigate=useNavigate()
    return(
        <div>
           Home.
           <button onClick={()=>{
            navigate('/Main')
           }}>Move To Main</button>
        </div>
    )
}
export default Home 