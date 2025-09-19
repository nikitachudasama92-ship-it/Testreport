import React from 'react'
import image from './image2.jpg'

function Card1() {
    return (

        <div style={{ border: '1px solid black', backgroundColor: 'cadetblue' }}>
            <div>
                <div class="container">   </div>

                <div class="card">
                    <div>
                        <p class="title">
                            <b> kurties</b>
                        </p>

                        <p class="desc">
                            Lorem ipsum dolor sit amet,<u> consectetur adipisicing elit. </u>Numquam quo placeat itaque vero
                            aspernatur
                            molestias exercitationem ab debitis rerum impedit, officiis cum, cupiditate consequatur eaque
                            voluptatem
                            labore beatae omnis aliquam.
                            <img style={{ borderRadius: '100px' }} src={image} alt="no images" height="200px" width="200px" />
                        </p>
                        <p class="price">
                            <b> Rs. 1000</b>
                            <strike> 1500</strike>
                            <button id="buynow">Buy now</button>
                        </p>
                    </div>
                </div>
            </div>
        </div>

    )

}
export default Card1