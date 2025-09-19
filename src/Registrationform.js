import React from 'react'
import { useNavigate } from 'react-router-dom'
function RegistrationForm() {
    const[data,setData]=React.useState({})
    let Navigate=useNavigate()
    const handleClick=(e)=>{
        Navigate('/')
    }
   const handlechange=(e)=>{
    setData({...data,[e.target.name]:e.target.value})

   }
    
      console.log(data)
    return (
       <div> 
         
           
            <div><label for="name"><b>Registration Date:</b> </label>
                <input type="text" name='date' onChange={(e) => {
                    handlechange(e)
                }} />
                </div>
                <hr/>
                <label for="name"><b> User Name:</b> </label>
                <input type="text" name='Username'  onChange={(e) => {
                    handlechange(e)
                }} />
               <div>
                <lable><b>Password</b></lable>
                <input type='password' name='Password' onChange={(e) => {
                    handlechange(e)
                }} /> 
               </div>
                <div>
                    <lable><b>Address:</b> </lable>
                    <input type="text" name='Add' onChange={(e) => {
                        handlechange(e)
                    }} /></div>
                <label> <b>Mobile:</b> </label>
                <input type="number" name='Mob' onChange={(e) => {
                    handlechange(e)
                }} />
                
                <div>
                    <label><b>DOB:</b></label>
                    <input type="date" name='DOB' onChange={(e) => {
                       handlechange(e)
                    }} />
                    <label> <b>Age:yrs.</b> </label>
                    <input type="number" name='Age'onChange={(e) => {
                      handlechange(e)
                    }} />
                    <label>
                        <b>Gender:</b>
                    </label>
                    <select name='gender' onChange={(e) => {
                        handlechange(e)
                    }}>
                        <option value="Male">
                            Male
                        </option>
                        <option value="Female"> Female</option>
                    </select>
                </div>
                <label for="name"><b>School Name:</b> </label>
                <input type="text" name='SN' onChange={(e) => {
                    handlechange(e)
                }} />
                <label> <b>Std:</b> </label>
                <input type="number" name='Std' onChange={(e) => {
                    handlechange(e)
                }} />
                <div>
                    <label for="name"><b>Parent's Occupation:</b> </label>
                    <input type="text" name='PO' onChange={(e) => {
                        handlechange(e)
                    }} />
                </div>
                <label for="name"><b>E-mail:</b> </label>
                <input type="text" name='email' onChange={(e) => {
                    handlechange(e)
                }} />
                <div>
                <label><b>Please tick the Applicable:</b></label>
                <input type="radio"  onChange={(e) => {
                    handlechange(e)
                }} value='Swimming'   name='Please tick the Applicable' />Swimming
                
                <input type="radio" onChange={(e) => {
                    handlechange(e)
                }} value='Skating' name='Please tick the Applicable' /> Skating
                
                <input type="radio" onChange={(e) => {
                    handlechange(e)
                }} value='Football' name='Please tick the Applicable' /> Football              
</div>
<label ><b>Batch:</b> </label>
                <input type="text" name='batch' onChange={(e) => {
                  handlechange(e)
                }} />
 <label ><b>Timing:</b> </label>
 <input type="time" name='timing'onChange={(e) => {
                    handlechange(e)
                }} />
                
                <div><label><b>Date of Admission:</b></label>
                    <input type="date" name='DoA' onChange={(e) => {
                     handlechange(e)
                    }} /></div>
<hr/>
          

                <div>
                 <center><button onClick={() => {
                    localStorage.setItem('Name', data.Username)
                    localStorage.setItem('Password', data.Password)

                    
                }}>
                   Register
                </button></center>
            </div>




        <center> <button onClick={()=>{
                handleClick()
}} >Login Form  </button></center>
        </div>
       
    )
}
export default RegistrationForm


