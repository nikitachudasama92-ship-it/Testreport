import React from 'react'
import { jsPDF } from "jspdf";
import { useNavigate } from 'react-router-dom';

function Bsnscard() {
    const[data,setData]=React.useState({})

    let navigate=useNavigate ()
    const handleClick=()=>{
 navigate('/')
    }

    const doc = new jsPDF(data);
   

    const handlechange=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
    
       }
          console.log(data)

    return (
        <div class='row' style={{ display:'flex'}}>
            
  <div class='col-md-4 m-4' style={{ border:'7px solid  black',borderRadius:'30px',boxShadow:'0 2px 3px 4px',height:'450px',backgroundColor:'bisque', width:'350px'  }}>          
                <form>
                    <br></br>
                <center> <h4 style={{ backgroundColor:'black', color:'white'}}> Buissness Card Genrator</h4></center>
                <label ><b>company Name:</b> </label>
                <input style={{borderRadius:'10px', width:300 }} type="text" class="form-control" value={data.CN}  name='CN'id="validationCustom01"  onChange={(e) => {
                    handlechange(e)
                }} />
                <div>
                    <label for="name" ><b>work</b> </label>
                    <input type="text" class="form-control" value={data.work} name='work' id="validationCustom01" style={{ width:300  }} onChange={(e) => {
                        handlechange(e)
                    }} />
                    </div>
                    <div><label> <b>Mobile:</b> </label>
                <input type="number" name='Mob' value={data.Mob} class="form-control" id="validationCustom01" style={{ width:300  }} onChange={(e) => {
                    handlechange(e)
                }} /></div>
                <div>
                    <lable><b>Address:</b> </lable>
                    <input type="text" name='Add' value={data.Add} class="form-control" id="validationCustom01" style={{ width:300  }} onChange={(e) => {
                        handlechange(e)
                    }} /></div>
                 
            
                </form>
            </div>
            <div class='col-md-3'></div>



            <div class='col-md-5'  >
                
                <div class="card" style={{ backgroundColor:'beige', border: '7px solid ',boxShadow:'0 2px 3px 4px',height:'60vh',width: "19rem",borderRadius:'30px',marginTop:'10%'}}>
           <div class="card-body"  >
           <center> <h4 style={{ backgroundColor:'black', color:'white'}}> Buissness Card</h4></center>
    <h3 class="card-title" style={{textAlign:'center',color:'maroon'}} > {data.CN}</h3> 
    <p >{data.work}</p>
    <p >{data.Mob}</p>
    
    <p >{data.Add}</p>
   
    
    
  </div>
  <button style={{borderRadius:'10px'}} onClick={()=>{
   
    doc.text(`${(data.CN)}`,60, 10);
    doc.text(`${(data.work)}`,10, 40);
    doc.text(`${(data.Mob)}`,10, 30);
    doc.text(`${(data.Add)}`,10, 20);
    

doc.save(`${data.CN}.pdf`);}}>

                Download
            </button>
            </div>
            

</div>
<button type="button" class="btn btn-success" style={{width:'300px'}} onClick={()=>{
    handleClick()
}} >Go To Index</button>
            </div> 
    )
}
export default Bsnscard