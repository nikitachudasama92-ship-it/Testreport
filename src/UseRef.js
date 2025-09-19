import React from "react";
//import React,{useRef} from "react";
import { useRef } from "react";

function Useref(){
    let input= useRef()
    const handleclick=()=>{
        // input.current.disabled=true   //for disable 
        // input.current.focus() // for peticular filed focus 
        input.current.value="Nikita"
    }
    return(
        <div>
         Name:   <input type="text" name="name" ></input>
           <br/>
         Mob:   <input type="Mob" name="mob"ref={input}></input>
            <br/>
         Email:   <input type="text" name="Email"></input>
         <br/>
         <button onClick={()=>{
            handleclick()
         }}>
            Submit
         </button>
                    </div>
    )
}
export default Useref