import React from "react";
import { Navigate } from "react-router-dom";
function Privateroutes(props){
    const isAuth=()=>{
        return false 
        
    }
    return(
        <div>
{isAuth()?props.children:<Navigate to='/'/>  }
        </div>
    )
}
export default Privateroutes
//isAuth means Function name
// if true it  open file and if  false  it lock the file  