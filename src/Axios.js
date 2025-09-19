import React, { useEffect } from "react";
import axios from 'axios';
function Axios(){
    useEffect(()=>{
        axios.get('https://fakestoreapi.com/products')
        .then((res)=>{
console.log(res.data)
        })
.catch((err)=>{
    console.log("Error",err)
})
    },[])
    return(
        <div>
            ABC
        </div>
    )
    
    
    
}
export default Axios