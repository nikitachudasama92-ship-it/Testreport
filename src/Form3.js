import React from 'react'
function Form3() {
    const[data,setData]=React.useState({})
   const handlechange=(e,type)=>{
    if(type=='date'){
        setData({...data,date:e.target.value})
    }
    else if (type=='name'){
        setData({...data,FN:e.target.value})
    }
    else if (type=='LN'){
        setData({...data,LN:e.target.value})
    }
    else if (type=='add'){
        setData({...data,add:e.target.value})
    }
    else if (type=='mob'){
        setData({...data,mob:e.target.value})
    }
    else if (type=='WA'){
        setData({...data,WA:e.target.value})
    }
    else if (type=='dob'){
        setData({...data,dob:e.target.value})
    }
    else if (type=='age'){
        setData({...data,age:e.target.value})
    }
    else if (type=='select'){
        setData({...data,select:e.target.value})
    }
    else if (type=='SN'){
        setData({...data,SN:e.target.value})
    }
    else if (type=='std'){
        setData({...data,std:e.target.value})
    }
    else if (type=='PO'){
        setData({...data,PO:e.target.value})
    }
    else if (type=='email'){
        setData({...data,email:e.target.value})
    }
    else if (type=='radio'){
        setData({...data,radio:e.target.value})
    }
    else if (type=='batch'){
        setData({...data,batch:e.target.value})
    }
    else if (type=='time'){
        setData({...data,time:e.target.value})
    }
    else if (type=='dateAd'){
        setData({...data,dateAd:e.target.value})
    }
   }
 console.log(data)
    return (
       <div> 
         
            <form>
            <div><label for="name"><b> Date:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e,'date')
                }} />
                </div>
                <hr/>
                <label for="name"><b> First Name:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e,'name')
                }} />
                <label for="Last Name" ><b> Last name:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e,'LN')
                }} />
                <div>
                    <lable><b>Address:</b> </lable>
                    <input type="text" onChange={(e) => {
                        handlechange(e,'add')
                    }} /></div>
                <label> <b>Mobile:</b> </label>
                <input type="number" onChange={(e) => {
                    handlechange(e,'mob')
                }} />
                <label> <b>whats App No.:</b> </label>
                <input type="number" onChange={(e) => {
                    handlechange(e,'WA')
                }} />
                <div>
                    <label><b>DOB:</b></label>
                    <input type="date" onChange={(e) => {
                        handlechange(e,'dob')
                    }} />
                    <label> <b>Age:yrs.</b> </label>
                    <input type="number" onChange={(e) => {
                        handlechange(e,'age')
                    }} />
                    <label>
                        <b>Gender:</b>
                    </label>
                    <select onChange={(e) => {
                        handlechange(e,'select')
                    }}>
                        <option value="Male">
                            Male
                        </option>
                        <option value="Female"> Female</option>
                    </select>
                </div>
                <label for="name"><b>School Name:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e,'SN')
                }} />
                <label> <b>Std:</b> </label>
                <input type="number" onChange={(e) => {
                    handlechange(e,'std')
                }} />
                <div>
                    <label for="name"><b>Parent's Occupation:</b> </label>
                    <input type="text" onChange={(e) => {
                        handlechange(e,'PO')
                    }} />
                </div>
                <label for="name"><b>E-mail:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e,'email')
                }} />
                <div>
                <label><b>Please tick the Applicable:</b></label>
                <input type="radio" onChange={(e) => {
                    handlechange(e,'radio')
                }} value='Swimming'   name='Please tick the Applicable' />Swimming
                
                <input type="radio" onChange={(e) => {
                    handlechange(e,'radio')
                }} value='Skating' name='Please tick the Applicable' /> Skating
                
                <input type="radio" onChange={(e) => {
                    handlechange(e,'radio')
                }} value='Football' name='Please tick the Applicable' /> Football
               
                <input type="radio" onChange={(e) => {
                    handlechange(e,'radio')
                }} value='Yoga' name='Please tick the Applicable' /> Yoga
                
                <input type="radio" onChange={(e) => {
                    handlechange(e,'radio')
                }} value='Cricket' name='Please tick the Applicable' /> Cricket
                
                <input type="radio" onChange={(e) => {
                    handlechange(e,'radio')
                }} value='Volleyball' name='Please tick the Applicable' /> Volleyball
                
                <input type="radio" onChange={(e) => {
                    handlechange(e,'radio')
                }} value='Kudo' name='Please tick the Applicable' /> Kudo
</div>
<label ><b>Batch:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e,'batch')
                }} />
 <label ><b>Timing:</b> </label>
 <input type="time"onChange={(e) => {
                    handlechange(e,'time')
                }} />
                
                <div><label><b>Date of Admission:</b></label>
                    <input type="date" onChange={(e) => {
                        handlechange(e,'dateAd')
                    }} /></div>
<hr/>
            </form>
        </div>
        
    )
}
export default Form3


