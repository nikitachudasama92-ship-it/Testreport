import { computeHeadingLevel } from "@testing-library/react";
import React, {useState,useEffect} from "react";
function Usef1(){
    const [data,setdata]=useState({Time:[]})
    useEffect(()=>{
        console.log()
        let ans=localStorage.getItem('data',data)
        setdata(JSON.parse(ans)?JSON.parse(ans):{Time:[]})
    },[])
    
    const handlechange=(e)=>{
        if(e.target.type=='checkbox'){
let arr=data.Time
if(arr.includes(e.target.value)){
arr.splice(arr.indexOf(e.target.value),1)
}
else{
    arr.push(e.target.value)
   
}
setdata({...data,Time:arr})
        }
        else{
            setdata({...data,[e.target.name]:e.target.value})

        }
    }
    console.log(data)
    

    return(
        <div>
            <label for="name"><b>first name:</b></label> 
            <input type="text" name='FN'  value={data.FN?data.FN:''} onChange={(e)=>{
                handlechange(e)
            }}/>
            <label for="name"><b>Last name:</b></label>
            <input type="text" name='LN' value={data.LN?data.LN:''} onChange={(e)=>{
                handlechange(e)
            }} />
            <div>
            <lable ><b>Address:</b></lable>
            <input type="text" name='Add'value={data.Add?data.Add:''} onChange={(e)=>{
                handlechange(e)
            }}/>
             <label> <b>Mobile:</b> </label>
                <input type="number" name='Mob'value={data.Mob?data.Mob:''} onChange={(e) => {
                    handlechange(e)
                }} />
                 <label>
                        <b>Gender:</b>
                    </label>
                    <select name='gender' value={data.gender?data.gender:''} onChange={(e) => {
                        handlechange(e)
                    }}> checked={data && data.Course=='JAVA'} 
                        <option value="Male">Male</option>
                        <option value="Female"> Female</option>
                    </select>
                   <div>
                    <label><b>Please tick the Course:</b></label>
                <input type="radio"  checked={data && data.Course=='python'} onChange={(e) => {
                    handlechange(e)
                }} value='python'   name='Course' />python
                
                <input type="radio" checked={data && data.Course=='ReactJS'} onChange={(e) => {
                    handlechange(e)
                }} value='ReactJS' name='Course' /> ReactJS
                
                <input type="radio" onChange={(e) => {
                    handlechange(e)
                }} value='JAVA'name='Course' /> JAVA     
                </div>
                
                <div><label><b>Date of Admission:</b></label>
                    <input type="date" name='DoA'value={data.DoA?data.DoA:''} onChange={(e) => {
                     handlechange(e)
                    }} /></div>
                    <label><b>Suitable Time</b></label>
                    <br/>
                    <input type="Checkbox"  onChange={(e) => {
                    handlechange(e)
                }}value='1012' name='Time'id='Suitable Time' 
                checked={data && data.Time && data.Time.includes('1012')}
                />10-12
                <br/>
                <input type="Checkbox"  onChange={(e) => {
                    handlechange(e)
                }}value='13' name='Time'id='Suitable Time'  checked={data  &&data.Time && data.Time.includes('13')}/>1-3<br/>
                <input type="Checkbox" onChange={(e) => {
                    handlechange(e)
                }} value='46' name='Time' id='Suitable Time'  checked={data  &&data.Time && data.Time.includes('46')} />4-6


            </div>
            <div>
            <button onClick={()=>{
                localStorage.setItem('data',(JSON.stringify(data)))
                setdata({})
            }}>Set Items</button>
            </div>

<div>
    <button onClick={()=>{

localStorage.removeItem('data')
    }}>
        Remove Items
    </button>
</div>
        </div>
    )
}
export default Usef1