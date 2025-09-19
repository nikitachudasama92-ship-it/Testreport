import React from "react";
import {useMemo} from "react";

function Usememo(){
const [A,seta]=React.useState(0)
const[B,setb]=React.useState(0)
const[Ans,setans]=React.useState(0)

const sum= useMemo(()=>{
    setans(A+B)
},[A,B])
console.log(Ans)
    return(
        <div>
<div class="input-group mb-3">
  <input type="text" class="form-control"  aria-label="Username" onChange={(e)=>{
seta(parseInt(e.target.value))
  }}/>
  
</div>
<div class="input-group mb-3">
  <input type="text" class="form-control"  aria-label="Username"onChange={(e)=>{
    setb(parseInt(e.target.value))
  }}/>
 
</div>
{Ans}
        </div>
    )
}
export default Usememo