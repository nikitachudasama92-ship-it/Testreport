import React from "react";
import { useNavigate } from "react-router-dom";
function Routing(){
 const[data,setData]=React.useState({})
 let navigate=useNavigate()
   const handleClick=(e)=>{
    navigate('/home')
   }
    
      console.log(data)
    return(
        <div>
       <button onClick={()=>{
handleClick()
       }}> Move to Router1</button>
        </div>
    )
}
export default Routing