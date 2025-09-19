import { Alert } from '@mui/material'
import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
function LoginForm() {
    const[data,setData]=React.useState({})
    let Navigate=useNavigate()
    const handClick=(e)=>{
        
        Navigate('/Expence')
    }
 
    
   
   const handlechange=(e)=>{
    setData({...data,[e.target.name]:e.target.value})

   }
    
      console.log(data)
    return (
       <div> 
         
           
           
                <label for="name"><b> User name :</b> </label>
                <input type="text" name='Username' onChange={(e) => {
                    handlechange(e)
                }} />
               <div>
                <lable><b>Password</b></lable>
                <input type='password' name='Password' onChange={(e) => {
                    handlechange(e)
                }} /> 
               </div>
                
               
<hr/>

           
           <div>
                 <center><button onClick={() => {
                   
                   let result = localStorage.getItem('Name')
                    let result1 = localStorage.getItem('Password')
                
                    if(data.Username==result && data.Password==result1){
                        alert('true')
                    }
                    else{
                        alert('false')
                    }
                 }}>

              
                  log in 
                </button></center>
            </div>
            <center><button onClick={()=>{
    handClick()
}} >Registration Form </button></center>
        </div>
        
    )
}
export default LoginForm

