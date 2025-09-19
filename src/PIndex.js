import { pink } from '@mui/material/colors'
import react from 'react'
import { useNavigate } from 'react-router-dom'
function Index(){
    const[data,setData]=react.useState()
     let navigate= useNavigate()
const handleClick=(e)=>{
   navigate('/Skill')
   }
   const handleEduClick=(e)=>{
    navigate('/Education')
   }
   const handleSClick=(e)=>{
   navigate('/Summary')
   }
   const handleProClick=(e)=>{
   navigate('/Project')
   }
   
   
   

   console.log(data)
    return(
        <div style={{backgroundColor:'pink' }}>
            <center>
<button type="button" class="btn btn-primary" onClick={()=>{
    handleClick()
}} >Skill</button>
<button type="button" class="btn btn-secondary" onClick={()=>{
handleEduClick()
}} >Education</button>
<button type="button" class="btn btn-success"onClick={()=>{
handleSClick()
}} >Summary</button>
<button type="button" class="btn btn-danger"onClick={()=>{
handleProClick()
}} >Project</button>
</center>
        </div> 
    )
}
export default Index