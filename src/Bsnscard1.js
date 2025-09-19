import React from "react";
import "./Bsnscard1.css"
function Bsnscard1(){
    const [data,setdata]=React.useState({})
    const handlechange=(e)=>{
        setdata({...data,[e.target.name]:e.target.value})
    }
    console.log(data)
    return(
<div className='container row'>
    <div className='col-md-6 form'  >
        hello
    </div>

</div>
    )
}
export default Bsnscard1






// import React from "react";
// import "./Bsnscard1.css"
// function App() {
// return(
//     <div className='container row'>
//         <div className='col-md-6 form'  >
//             hello
//         </div>
    
//  </div>
// )
// }
// export default App