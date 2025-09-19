import React from "react";
import axios from "axios";
import image from './Weather.jpg'
function Weapp() {
  const [data, setData] = React.useState("")
  const [wapp, setwapp] = React.useState({})

  const handlechange = (e) => {
    setData(e.target.value)
  }

  const handleclick = () => {
    console.log(data);
    let apiKey = '5f114b623b2c42d49c3102625230807';
    axios.get(` http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${data}&aqi=no`)

      .then((res) => {
        setwapp(res.data)
      })
      .catch((err) => {
        console.log("error", err)
      });
  };

  return (
    <div>




      <div className='m-4' style={{ border: '5px black solid', borderRadius: '10px', boxShadow: '5 3px 4px 5px' }}>

        <nav class="navbar bg-body-tertiary">
          <div class="container-fluid">
            <a class="navbar-brand">Weather Information</a>

            <input class="form-control me-2" type="Search" placeholder="City Name" aria-label="Search" onChange={(e) => {
              handlechange(e)
            }} />
            <button class="btn btn-outline-success" type="submit" onClick={() => {
              handleclick()
            }}>Search</button>

          </div>
        </nav>
        <div class="card text-bg-dark" >
          <img src={image} style={{ height: "400px", Width: "200px", justifyContent: "center" }} class="card-img" alt="No Images" />
          <div class="card-img-overlay">
            <center>
              <div class="position-absolute bottom-50 end-50">
                <h2><p class="card-title" >Location</p></h2>
             <b>   <p class="card-title">Temprature : {wapp.current ? wapp.current.temp_c : ""}</p></b>
             <b>  <p class="card-title">Cloud: {wapp.current ? wapp.current.cloud:""}</p></b>
             <b>  <p class="card-text">Humidity:{wapp.current?wapp.current.humidity:""}</p></b>
             <b>   <p class="card-text"><small>Wind:{wapp.current?wapp.current.wind_mph:""}</small></p></b>
              </div>
            </center>
          </div>
        </div>

      </div>
    </div>
  )
}
export default Weapp