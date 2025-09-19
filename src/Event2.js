import React from 'react'

function Event2(){
    const handleClick=()=>{
        alert('clicked 2')
}

return (
<div>
<button type="button" class="btn btn-primary" onClick={()=>{
    //alert('clicked 2')
    handleClick()
}  
}> clik on
</button> 

<button onClick={()=>{
    handleClick()
}}>
    Click 2
</button>

<input onChange={(e)=>{
console.log(e.target.value)
}}/>
</div>
)
}
export default Event2
//second method of onchange

