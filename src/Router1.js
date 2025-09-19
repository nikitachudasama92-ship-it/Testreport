import React from "react";
import { useNavigate } from "react-router-dom";
function Routing1(){
  const[data,setData]=React.useState({})
  let navigate=useNavigate()
    const handleClick=(e)=>{
     navigate('/About')
 
    }
     
       console.log(data)
    return(
        <div>
        <button onClick={()=>{
         handleClick() 
        }} > Move to Router</button>
        </div>
    )
}
export default Routing1