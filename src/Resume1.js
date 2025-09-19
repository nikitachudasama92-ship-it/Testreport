import React from 'react'
import image from './image.png'


function Resume1() {
  let x = "Nikita R. Chudasama"
  let y="Female"
  return (

    <div className='trial'>
      <div class="row" >
        <div class="col-md-2">

        </div>
        <div class='col-md-4' >

          <img style={{ borderRadius: '100px' }} src={image} alt="no images" height="200px" width="200px" />
        </div>

        <div class='col-md-6'  >
          <table class="table table-success">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <td scope="col">{x}</td>
              </tr>
            </thead>
            <thead>
              <tr>
                <th scope="row">Gender</th>
                <td>{y}</td>
              </tr>
              <tr>
                <th scope="row">Date of Birth</th>
                <td>02\01\1992</td>

              </tr>
              <tr>
                <th scope="row">Email ID</th>
                <td colspan="2">nikitachudasama92@gmail.com</td>
              </tr>
              <tr>
                <th scope="row">Mobile</th>
                <td colspan="2">9327146788</td>
              </tr>
              <tr>
                <th scope="row"><a href="#" class="link-primary">Link in</a></th>
                <td colspan="2">Nikita chudasama</td>
              </tr>
              <tr>
                <th scope="row"><a href="#" class="link-primary">Whats App</a></th>
                <td colspan="2">Nikita chudasama</td>
              </tr>
            </thead>
          </table>
        </div>

      </div>

    </div>
  )

}
export default Resume1

// value is always in curly bracket ex. x and y  