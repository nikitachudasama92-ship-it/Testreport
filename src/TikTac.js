import React from "react";

function TikTac(){
    const [data,setdata]=React.useState([
        [null,null,null],
        [null,null,null],
        [null,null,null],
    ])
     let arr=[x,y]
     x=[o]
     y=[x]
    return(
       
<div style={{border:'1px solid black', height:'30px', width:'180px',backgroundColor:'lightcoral',alignContent:'centre' }}>
<h3>TIK TAK TOE</h3>
{/* <button onClick={()=>{
    {arr.map}
}}>{x} </button> */}



<div className="Container">
    <div className="box">
        
    </div>


</div>
</div> 
    )
}

export default TikTac