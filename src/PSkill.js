import React from 'react'
import image from './image.png'
import { useNavigate } from 'react-router-dom'


function Resume1() {
    const[data,setdata]=React.useState()
    let navigate=useNavigate()
    const handleClick=()=>{
 navigate('/')
    }
    console.log(data)
  let x = "Nikita R. Chudasama"
  let y="Female"
  return (
    <div>
 <div class="row" >
        <div class='col-md-6'>
          <b>
            <center>

              <u><h4>  Skills</h4></u>
            </center>

           </b>
            
           <table class="table">
        
           <thead>
              <tr>
                <th scope="row">Quick Learner.</th>
                
              </tr>
              <tr>
                <th scope="row">Good Listener</th>
            
              </tr>
              <tr>
                <th scope="row">HardWorking.</th>
                
              </tr>
              <tr>
                <th scope="row">Leadership Quality.</th>
                </tr>
                </thead>
          </table> 

         
              </div>
              <div class='col-md-6'  >
                
                <b>
                  <center>
                    <u><h4> Technical Skills</h4></u>
                  </center>
                
                 </b>
                 
            <div class="accordion" id="accordionExample">
              <div class="accordion-item">
                <h2 class="accordion-header">
                  <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                   HTML
                  </button>
                </h2>
                <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div class="accordion-body">
                    Html is used to give structure of websiteHTML stands for Hyper Text Markup Language. HTML is the standard markup language for creating Web pages. HTML describes the structure of a Web page. HTML consists of a series of elements. HTML elements tell the browser how to display the content.
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <h2 class="accordion-header">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                   CSS
                  </button>
                </h2>
                <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div class="accordion-body">
                    CSS is used to give design to website structure. CSS stands for cascading style sheets. In short, CSS is a design language that makes a website look more appealing than just plain or uninspiring pieces of text. Whereas HTML largely determines textual content, CSS determines visual structure, layout, and aesthetics.
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <h2 class="accordion-header">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                   JAVAScript
                  </button>
                </h2>
                <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div class="accordion-body">
                    v
                  </div>
                </div>
              </div>
            </div>
              </div>
              
              </div>

<button type="button" class="btn btn-success" onClick={()=>{
    handleClick()
}} >Go to Index</button>
    </div>
  )

}
export default Resume1

// value is always in curly bracket ex. x and y  