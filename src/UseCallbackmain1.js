import React, { useCallback } from "react";
import UseCallbackValue from "./UseCallbackValue";
import UseCallbackButton from "./UseCallbackButton"


function UseCallbackmain (){
    const [age,setage]=React.useState(18)
    const [salary,setsalary]=React.useState(25900)

    const incAge=useCallback(()=>{
        setage(age+1)
    },[age])
    const incSalary=useCallback(()=>{
        setsalary(salary+5000)
    },[salary])
    return(
        <div>
            <UseCallbackValue text='age' value={age}/>
            <UseCallbackButton text='age' value={incAge}/>
            <UseCallbackValue text='salary' value={salary}/>
            <UseCallbackButton text='salary' value={incSalary}/>

        </div>
    )
}
export default UseCallbackmain
