import React, { useEffect } from "react";
import axios from "axios";
function Axipost() {
    const [data, setdata] = React.useState({})
const handlechange = (e) => {
        setdata({ ...data, [e.target.name]: e.target.value })
    }
const handleclick=()=>{
    // console.log("data",data)
 axios.post('https://fakestoreapi.com/products',data)
 .then ((res)=>{
    console.log("data",res.data)
 })
 .catch((err)=>{
    console.log("error",err)
 })
}


    return (
        <div style={{ backgroundColor: 'pink', border: '1px solid black', }}>

            <div><label for="name"><b> ID</b> </label>
                <input type="text"  name="id" value={data.id} onChange={(e)=>{
                    handlechange(e)
                }}
                />
            </div>
            <div><label for="name"><b> Category</b> </label>
                <input type="text" name="category" value={data.category} onChange={(e)=>{
                    handlechange(e)
                }}
                />
            </div>
            <div><label for="name"><b> Discription</b> </label>
                <input type="text" name="discription" value={data.discription} onChange={(e)=>{
                    handlechange(e)
                }}
                />
            </div>
            <div><label for="name"><b> Price</b> </label>
                <input type="text" name="price" value={data.price} onChange={(e)=>{
handlechange(e)
                }}
                />
            </div>
            {/* <div><label for="name"><b> Rating</b> </label>
                <input type="text" name="Rating" value={data.Rating} onChange={(e)=>{

                }}
                />
            </div> */}
            <div><label for="name"><b> Title</b> </label>
                <input type="text" name="title" value={data.title}  onChange={(e)=>{
handlechange(e)
                }}
                      
                />
            </div>
            <button onClick={()=>{
                handleclick()
            }}>
                Post 
            </button>


        </div>



    )
}
export default Axipost