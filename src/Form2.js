import React from 'react'
function Form2() {
    const[data,setData]=React.useState({})
    const handlechange = (e) => {
        setData({...data,name:e.target.value})
    }
    const handleDatechange=(e)=>{
        setData({...data,date:e.target.value})
    }
    const handleFNchange=(e)=>{
        setData({...data,FirstName:e.target.value})
    }
    const handleLNchange=(e)=>{
        setData({...data,Name:e.target.value})
    }
    const handleaddchange=(e)=>{
        setData({...data,Add:e.target.value})
    }
    const handlemobchange=(e)=>{
        setData({...data,Mob:e.target.value})
    }
    const handleWAchange=(e)=>{
        setData({...data,WA:e.target.value})
    }
    const handledatechange=(e)=>{
        setData({...data,Date:e.target.value})
    }
    const handleAgechange=(e)=>{
        setData({...data,Age:e.target.value})
    }
    const handleselectchange = (e) => {
        setData({...data,Gender:e.target.value})
    }
    const handleSNchange = (e) => {
        setData({...data,SchoolName:e.target.value})
    }
    const handlestdchange = (e) => {
        setData({...data,Std:e.target.value})
    }
    const handlePOchange = (e) => {
        setData({...data,parentsOccupation:e.target.value})
    }
    const handleEMchange = (e) => {
        setData({...data,Email:e.target.value})
    }
    const handleradiochange=(e)=>{
        setData({...data,Applicable:e.target.value})
      }   
      const handleBatchchange=(e)=>{
        setData({...data,Batch:e.target.value})
      } 
      const handletimechange=(e)=>{
        setData({...data,Timming:e.target.value})
      } 
      const handledateAchange=(e)=>{
        setData({...data,DateOfAdmission:e.target.value})
      } 



      console.log(data)
    return (
       <div> 
         
            <form>
            <div><label for="name"><b> Date:</b> </label>
                <input type="text" onChange={(e) => {
                    handleDatechange(e)
                }} />
                </div>
                <hr/>
                <label for="name"><b> First Name:</b> </label>
                <input type="text" onChange={(e) => {
                    handleFNchange(e)
                }} />
                <label for="Last Name" ><b> Last name:</b> </label>
                <input type="text" onChange={(e) => {
                    handleLNchange(e)
                }} />
                <div>
                    <lable><b>Address:</b> </lable>
                    <input type="text" onChange={(e) => {
                        handleaddchange(e)
                    }} /></div>
                <label> <b>Mobile:</b> </label>
                <input type="number" onChange={(e) => {
                    handlemobchange(e)
                }} />
                <label> <b>whats App No.:</b> </label>
                <input type="number" onChange={(e) => {
                    handleWAchange(e)
                }} />
                <div>
                    <label><b>DOB:</b></label>
                    <input type="date" onChange={(e) => {
                        handledatechange(e)
                    }} />
                    <label> <b>Age:yrs.</b> </label>
                    <input type="number" onChange={(e) => {
                        handleAgechange(e)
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
                    handleSNchange(e)
                }} />
                <label> <b>Std:</b> </label>
                <input type="number" onChange={(e) => {
                    handlestdchange(e)
                }} />
                <div>
                    <label for="name"><b>Parent's Occupation:</b> </label>
                    <input type="text" onChange={(e) => {
                        handlePOchange(e)
                    }} />
                </div>
                <label for="name"><b>E-mail:</b> </label>
                <input type="text" onChange={(e) => {
                    handleEMchange(e)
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
                    handleBatchchange(e)
                }} />
 <label ><b>Timing:</b> </label>
 <input type="time"onChange={(e) => {
                    handletimechange(e)
                }} />
                
                <div><label><b>Date of Admission:</b></label>
                    <input type="date" onChange={(e) => {
                        handledateAchange(e)
                    }} /></div>
<hr/>
            </form>
        </div>
        
    )
}
export default Form2


