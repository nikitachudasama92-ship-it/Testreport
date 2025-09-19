import React, {useEffect} from "react";
import axios from "axios";

function Axi(){
    const[data,setdata]=React.useState([])
    
    useEffect(()=>{
        axios.get('https://fakestoreapi.com/products')
        .then((res)=>{
            console.log(res.data)
            setdata(res.data)
        })

        .catch((err)=>{
            console.log("Error",err)
        })
    },[])
    console.log('data',data)
    return(
        <div>
        <table border='1'>
        <tr>
            <td>ID</td>
            <td>Category</td>
            <td>Discription</td>
            <td>Image</td>
            <td>Price</td>
            <td>Rating</td>
            <td>Title</td>
        </tr>

        {data && data.map((val)=>(
<tr>
    <td>{val.id}</td>
    <td>{val.category}</td>
    <td>{val.description}</td>
    <td>{val.image}</td>
    <td>{val.price}</td>
    <td>{val.Rating}</td>
    <td>{val.title}</td>
</tr>

        ))}
        </table>
        </div>
    )
}
export default Axi

