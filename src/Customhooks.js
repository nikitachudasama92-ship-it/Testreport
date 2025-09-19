import React from "react";
function Customhooks(){
const[data,setdata]=React.useState({})
const[sum,setsum]=React.useState(0)

const handlechange=(e)=>{
    setdata({...data,[e.target.name]:e.target.value})
}
const handleClick=()=>{
    setsum(parseInt(data.no1)+parseInt(data.no2))
}
    return[data,sum,handlechange,handleClick]
}
export default Customhooks 