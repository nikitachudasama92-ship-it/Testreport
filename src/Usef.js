import React,{useEffect} from 'react'
import { use } from 'react'
function Usef(){
    const[name,setName]=React.useState('Nikita')
    const[color,setColor]=React.useState('Red')
    useEffect(()=>{
        console.log("Useeffect called")
    })
    return(
        <div>
            <button  onClick={()=>{setName('abc')}}>
                change Name  </button>
                {name}
                
            <button onClick={()=>{setColor('Blue')}}>
                change color
            </button>
   
    {color}
        </div>
    )
}
export default Usef