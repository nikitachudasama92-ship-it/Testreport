import React from "react";
import New from "./New";

function New2() {

   let [data,setData]=React.useState(true);
   const handleClick=()=>{
    setData(!data)
   }
   return(
    <div>
        <button onClick={handleClick}>Click Me</button>
        {data ? <New/>:null}
        {/* this  also valid  {data && <New />} */}
        {data ? <New/>: <div>No data found</div>}
    </div>
    )
}


export default New2;

