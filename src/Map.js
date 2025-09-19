import React from 'react'

function Map(){
    let products=[
        {id:1,name:'A',cost:1000},
        {id:2,name:'B',cost:200},
        {id:3,name:'C',cost:300},
        {id:4,name:'D',cost:400},
    ]
    return(
        <div>
            <table border='1'>
                {products.map((val)=>(
                    <tr>
                      <td> {val.id}</td>   
                     <td> {val.name}</td>  
                     <td> {val.cost}</td>  
                    </tr>
                ))}
            </table>
        </div>
    )
}
export default Map