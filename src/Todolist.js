import React from "react";
import "./Todolist.css"
import { computeHeadingLevel } from "@testing-library/react";
function Todo() {
    const [data, setData] = React.useState({})
    const [arr, setarr] = React.useState([])
    const [update, doUpdate] = React.useState(false)

    const [updateId, setUpdateId] = React.useState()


    const handlechange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value, id: arr.length + 1 })
    }
    const handlearrchange = (e) => {
        console.log([...arr, data])
        setarr([...arr, data])
        doUpdate(!update)
    }
    const handleClick = () => {
        setData({})
    }
    const handleUpdateClick = () => {
        let updateData = arr.find((val1) => (
            val1.id == updateId
        ))
        updateData.name = data.name
        updateData.Desc = data.Desc
        setData(updateData)

    }




    console.log(arr)

    return (

        <div className='m-2' style={{ backgroundColor: 'cadetblue' }}>
            <div class="container ">
                <center><div class="card1">
                    <div>
                        <p class="title" >
                            <u> <b> To Do List</b></u>
                        </p>
                        <lable for="name">Title</lable>
                        <input type="text" name='name' value={data.name ? data.name : ''} onChange={(e) => {
                            handlechange(e)
                        }} />
                        <div>
                            <lable for="Desc">Desc.</lable>
                            <input type="text" name='Desc' value={data.Desc ? data.Desc : ''} onChange={(e) => {
                                handlechange(e)
                            }} />
                        </div>
                    </div>

                    <hr />
                    <div>
                        <button onClick={() => {
                            handlearrchange()
                            handleClick()

                        }}>
                            Submit
                        </button>
                        <button onClick={() => {
                            handleUpdateClick()
                        }}>
                            Update
                        </button>

                    </div>
                </div>
                    <hr />
                </center>
                <div className="box row">

                    {arr.map((val, index) => (
                        <div class="card col-md-3" >
                            <div>
                                <p class="title">
                                    <u> <b> To Do List</b></u>
                                </p>
                                {val.name}
                                <br />
                                {val.Desc}
                                <br />
                                <hr />

                                <button id="Remove" onClick={() => {

                                    let x = arr;
                                    x.splice(index, 1)
                                    setarr(x)
                                    console.log(x)
                                    doUpdate(!update)
                                }}>Remove </button>

                                <button id="Edit" onClick={() => {
                                    setData(val)
                                    setUpdateId(val.id)
                                    doUpdate(!update)

                                }}>Edit </button>
                            </div>

                        </div>


                    ))}



                </div>
            </div>

        </div>
    )
}
export default Todo