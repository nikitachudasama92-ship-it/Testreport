import React from 'react'
function Form1(){
    const [Name, setName]= React.useState('');
    const [Mobile, setMobile]= React.useState('');
    const [Gender, setGender]= React.useState('');
    const [radio, setradio]= React.useState('');
    const [check,setcheck]= React.useState([]);

    const handlechange = (e) => {
        setName(e.target.value)
    }
    const handleMobilechange = (e) => {
        setMobile(e.target.value)
    }
const handleGenderchange=(e)=>{
    setGender(e.target.value)
}
const handleradiochange=(e)=>{
    setradio(e.target.value)
}
const handlecheckchange=(e)=>{
    let data=check
    if(data.includes(e.target.value)){
data.splice(data.indexOf(e.target.value),1)
    }
    else{
        data.push(e.target.value)

    }
    setcheck(data)
}


    return(
        <div>
<label for="name"><b>  Name:</b> </label>
                <input type="text" onChange={(e) => {
                    handlechange(e)
                }} />

<label> <b>Mobile:</b> </label>
                <input type="number" onChange={(e) => {
                    handleMobilechange(e)
                }} />

                <label><b>Gender:</b></label>
                    <select onChange={(e) => {
                        handleGenderchange(e)
                    }}>
                        <option value="Male">
                            Male
                        </option>
                        <option value="Female"> Female</option>
                    </select>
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
</div>

<label><b>Gender:</b></label>
<input type="checkbox" onChange={(e) => {
                    handlecheckchange(e)
                }} value='Male' name='Gender' /> Male
                <input type="checkbox" onChange={(e) => {
                    handlecheckchange(e)
                }} value='Female' name='Gender'/> Female
                    

<div>
<button onClick={()=>{
                console.log(Name,Mobile,Gender,radio,check)
            }}>
                Submit
            </button>
            </div>
        </div>
    )
}
export default Form1