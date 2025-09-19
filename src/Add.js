import React from "react";
import Customhooks from "./Customhooks";
function Add(){
    const[data,sum,handlechange,handleClick]=Customhooks()
    return(
<div>
     <input type="text"name="no1" value={data.no1} onChange={(e)=>{
        handlechange(e)
     }} />name

    <input type="text" name="no2" value={data.no2} onChange={(e)=>{
        handlechange(e)
     }} /> surname
<button onClick={()=>{
    handleClick()
}}>ADD</button>

 <input type="text" name="sum" value={sum} />

</div>
    )
}
export default Add