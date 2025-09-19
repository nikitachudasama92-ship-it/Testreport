import React from 'react'

function Event(){
    const handleClick=()=>{
        alert('clicked 2')
    }
    const handlechange=(e)=>{
        console.log(e.target.value)
    }
    const handleselectchange=(e)=>{
console.log(e.target.value)
    }
    const handledatechange=(e)=>{
        console.log(e.target.value)
            }
      const handleradiochange=(e)=>{
        console.log(e.target.value)
      }     
      
    return(
<div>
<button type="button" class="btn btn-primary" onClick={()=>{
   // alert('clicked ')
   handleClick()
}}> form </button>
<button onClick={()=>{
    handleClick()
}}>
    Click 2
</button>
<input onChange={(e)=>{
handlechange(e)
}}/>
<select class="form-select" aria-label="Default select example" onChange={(e)=>{
handleselectchange(e)
}}>
  <option selected >Open this select menu</option>
  <option value="1">One</option>
  <option value="2">2</option>
  <option value="3">Three</option>
  
</select>


<input type="date" id="birthday" name="birthday" onChange={(e)=>{
handledatechange(e)
}}/> 
 <label>Gender</label>
  <input type="radio"  onChange={(e)=>{
handleradiochange(e)
}} value='male' name='gender'/>Male 
  <input type="radio" onChange={(e)=>{
handleradiochange(e)
}} value='female' name='gender'/> Female          
      
              
</div>
    )
}
export default Event
// onclick is for make event 
//IMP

//first method of on change 




// let count=0
// const handleClick=()=>{
// count++
// console.log(count)
// }
// const minClick=()=>{
// count--
// console.log(count)
