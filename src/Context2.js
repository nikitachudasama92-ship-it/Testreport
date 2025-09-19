import React,{useContext} from "react";
import User from './CreateContext1'

function Context2(){
    let data=useContext(User)
    console.log("Data",data)
    return(
        <div>
Context2
        </div>
    )
}
export default Context2
