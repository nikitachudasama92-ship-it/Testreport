import React from "react";
import axios from "axios";
function Axidelet(){
    const[data,setdata]=React.useState()
    const handleclick=()=>{
        axios.delete('https://fakestoreapi.com/products/2')
        .then ((res)=>{
            console.log(res.data)
        })
        .catch((err)=>{
            console.log(err)
        }
    )
    }
    return(
        <div>
<button onClick={()=>{
    handleclick()
}}>
    delete
</button>

        </div>
    )
}
export default Axidelet