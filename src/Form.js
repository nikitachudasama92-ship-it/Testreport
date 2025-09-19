import React from 'react'
function Form() {
    const handlechange = (e) => {
        console.log(e.target.value)
    }
    const handleselectchange = (e) => {
        console.log(e.target.value)
    }
    const handleradiochange=(e)=>{
        console.log(e.target.value)
      }     
    return (
       <div className="container-fluid" style={{backgroundColor:'pink'}}>
             
         <center><legend><u>Activities Admission form</u></legend></center>
            <form>
            <div><label for="name"><b> Date:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e)
                }} />
                </div>
                <hr/>
                <label for="name"><b> First Name:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e)
                }} />
                <label for="Last Name" ><b> Last name:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e)
                }} />
                <div>
                    <lable><b>Address:</b> </lable>
                    <input type="text" onChange={(e) => {
                        handlechange(e)
                    }} /></div>
                <label> <b>Mobile:</b> </label>
                <input type="number" onChange={(e) => {
                    handlechange(e)
                }} />
                <label> <b>whats App No.:</b> </label>
                <input type="number" onChange={(e) => {
                    handlechange(e)
                }} />
                <div>
                    <label><b>DOB:</b></label>
                    <input type="date" onChange={(e) => {
                        handlechange(e)
                    }} />
                    <label> <b>Age:yrs.</b> </label>
                    <input type="number" onChange={(e) => {
                        handlechange(e)
                    }} />
                    <label>
                        <b>Gender:</b>
                    </label>
                    <select onChange={(e) => {
                        handleselectchange(e)
                    }}>
                        <option value="Male">
                            Male
                        </option>
                        <option value="Female"> Female</option>
                    </select>
                </div>
                <label for="name"><b>School Name:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e)
                }} />
                <label> <b>Std:</b> </label>
                <input type="number" onChange={(e) => {
                    handlechange(e)
                }} />
                <div>
                    <label for="name"><b>Parent's Occupation:</b> </label>
                    <input type="text" onChange={(e) => {
                        handlechange(e)
                    }} />
                </div>
                <label for="name"><b>E-mail:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e)
                }} />
                <div>
                <label><b>Please tick the Applicable:</b></label>
                <input type="radio" onChange={(e) => {
                    handleradiochange(e)
                }} value='Swimming'   name='Please tick the Applicable' />Swimming
                
                <input type="radio" onChange={(e) => {
                    handleradiochange(e)
                }} value='Skating' name='Please tick the Applicable' /> Skating
                
                <input type="radio" onChange={(e) => {
                    handleradiochange(e)
                }} value='Football' name='Please tick the Applicable' /> Football
               
                <input type="radio" onChange={(e) => {
                    handleradiochange(e)
                }} value='Yoga' name='Please tick the Applicable' /> Yoga
                
                <input type="radio" onChange={(e) => {
                    handleradiochange(e)
                }} value='Cricket' name='Please tick the Applicable' /> Cricket
                
                <input type="radio" onChange={(e) => {
                    handleradiochange(e)
                }} value='Volleyball' name='Please tick the Applicable' /> Volleyball
                
                <input type="radio" onChange={(e) => {
                    handleradiochange(e)
                }} value='Kudo' name='Please tick the Applicable' /> Kudo
</div>
<label ><b>Batch:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e)
                }} />
 <label ><b>Timing:</b> </label>
 <input type="time"onChange={(e) => {
                    handlechange(e)
                }} />
                
                <div><label><b>Date of Admission:</b></label>
                    <input type="date" onChange={(e) => {
                        handlechange(e)
                    }} /></div>

<div>
<label ><b>Signature:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e)
                }} />
</div>






            </form>
            
        </div>
        
    )
}
export default Form


