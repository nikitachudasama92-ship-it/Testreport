import React from 'react'
import { jsPDF } from "jspdf";
import './Resumegen.css';

function Resumegnrtr() {
  const [data, setData] = React.useState({})
  const doc = new jsPDF(data);


  const handlechange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })

  }
  console.log(data)
  return (
<div class="row">

    <div class="container" style={{ border: '7px solid  black', borderRadius: '20px', boxShadow: '0 2px 3px 4px', height: '520px', backgroundColor: 'bisque', width: '1000px' }}>

      <h1 class="text-center" >  Resume Generator</h1>
      <hr />

      <div class="row" style={{ display: 'flex' }}>
        <div class="col-md-6">
          <h4>Personal Information </h4>
          <div>

            <div class="mb-3">
              <label for="exampleFormControlInput1" class="form-label">Your Name </label>
              <input type="Text" class="form-control" id="exampleFormControlInput1" value={data.name} name='name' placeholder="Your Name" onChange={(e) => {
                handlechange(e)
              }} />
            </div>
          </div>

          <div class="mb-3">
            <label for="exampleFormControlTextarea1" class="form-label"> Address</label>
            <textarea class="form-control" id="exampleFormControlTextarea1" value={data.add} name='add' onChange={(e) => {
              handlechange(e)
            }} ></textarea>
          </div>

          <div class="mb-3">
            <label for="exampleFormControlInput1" class="form-label"> Mobile No. </label>
            <input type="number" class="form-control" id="exampleFormControlInput1" value={data.mob} name='mob' placeholder="" onChange={(e) => {
              handlechange(e)
            }} />
          </div>
          <div class="mb-3">
            <label for="exampleFormControlInput1" class="form-label">Linked In  </label>
            <input type="Text" class="form-control" id="exampleFormControlInput1" value={data.LN} name='LN' placeholder="Your Link " onChange={(e) => {
              handlechange(e)
            }} />
          </div>
        </div>




        <div class="col-md-6">
          <h4>Professional Information</h4>
          <div>

            <div class="mb-3">
              <label for="exampleFormControlTextarea1" class="form-label">  Academic Qualification</label>
              <textarea class="form-control" id="exampleFormControlTextarea1" value={data.AD} name='AD' onChange={(e) => {
                handlechange(e)
              }} ></textarea>
            </div>
            <div class="mb-3">
              <label for="exampleFormControlTextarea1" class="form-label"> Work Experiance</label>
              <textarea class="form-control" id="exampleFormControlTextarea1" value={data.WE} name='WE' onChange={(e) => {
                handlechange(e)
              }} ></textarea>
            </div>
            <div class="mb-3">
              <label for="exampleFormControlTextarea1" class="form-label">Objectives</label>
              <textarea class="form-control" id="exampleFormControlTextarea1" value={data.Obj} name='Obj' onChange={(e) => {
                handlechange(e)
              }} ></textarea>
            </div>
          </div>
          </div>



  
  
          <div class="card" style={{ backgroundColor: 'beige', border: '7px solid ', boxShadow: '0 2px 3px 4px', borderRadius: '30px', marginTop: '5%', }}>
            <div class="card-body"  >
              <center> <h2 style={{ backgroundColor: 'black', color: 'white' }}> My Resume </h2>
             
                <h4 class="card-title" style={{ textAlign: 'center', color: 'maroon' }} > {data.name}</h4>
                <p>{data.add}</p>
                <p>{data.mob}</p></center><hr/>
                <p>{data.LN}</p>
                 <p>{data.AD}</p>
                 <p>{data.WE}</p>
                 <p>{data.Obj}</p>
                
              </div>
           
         
            <center> <button style={{ borderRadius: '10px' }} onClick={() => {

              doc.text(`${(data.name)}`, 60, 10);
              doc.text(`${(data.add)}`, 10, 40);
              doc.text(`${(data.mob)}`, 10, 30);
              doc.text(`${(data.LN)}`, 10, 20);
              doc.text(`${(data.AD)}`, 10, 20);


              doc.save(`${data.CN}.pdf`);
            }}>

              Download
            </button></center>
          </div>
          </div>
</div>
        </div>


 

  )

}
export default Resumegnrtr
