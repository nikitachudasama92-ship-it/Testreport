import react from 'react'
import { useNavigate } from 'react-router-dom'
function Education(){
    const [data,setdata]=react.useState()
    let navigate=useNavigate()
    const handleClick=()=>{
        navigate('/')
    }
     console.log(data)
    return(
        <div>
<b>Educational Information </b>
      <div class="row" >
      <div class='col-md-12'>
        <center><b>
         <u><h4> Education Details</h4></u>
         <hr/>
        </b>
        </center>
      </div>
      
        <div class="row" >
          <div class='col-md-12'>
            <table class="table table-hover">
                <thead>
                  <tr>
                    <th scope="col">Course</th>
                    <th scope="col">School/College</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">10th</th>
                    <td>Vishvaniketan</td>
                    
                    
                  </tr>
                  <tr>
                    <th scope="row">Diploma</th>
                    <td>GGP</td>
                  </tr>
                  <tr>
                    <th scope="row">B.Com</th>
                    <td colspan="2">H.K Commerce college</td>
                  
                  </tr>
                </tbody>

            </table>
            <hr/>
       </div>
       <div class="row" >
            <div class='col-md-12'>
              <center><b>
               <u><h4> Knowledge And Skills</h4></u>
              </b>
              
              </center>
              <hr/>
            </div>
            </div>
           

           </div>
           </div>
<button type="button" class="btn btn-success" onClick={()=>{
    handleClick()
}}>Go To Index</button>
        </div>
    )
}
export default Education
