import React from 'react'
import image from './image2.jpg'

function Card1(props){
    console.log((props))
    return(
     
        <div style={{border:'1px solid black', backgroundColor:'cadetblue' }}>
        <div>
    <div class="container">   </div>

    <div class="card">
        <div>
            <p class="title">
                <b> {props.data.name}</b>
            </p>
            
            <p class="desc">
                {props.data.desc}
                        
                        <img style={{ borderRadius: '100px' }} src={image} alt="no images" height="200px" width="200px" />
                    </p>
                    <p class="price">
                        <b> {props.data.price}</b>
                        <strike> 2500</strike>
                        <button id="buynow">Buy now</button>
                    </p>
                </div>
            </div>
            </div>
            </div>
            
    )

}
export default Card1