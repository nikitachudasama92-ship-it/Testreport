import React, { useState, useEffect } from "react";
function UseEfct() {
    const [data, setData] = useState({})

    useEffect(() => {
        console.log()
        let ans = localStorage.getItem('data', data)
        setData(JSON.parse(ans) ? JSON.parse(ans) : {})
    }, [])

    const handlechange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    console.log('data', data)

    return (
        <div>

            <div><label for="name"> Name </label>
                <input type="text" name='name'
                    value={data.name ? data.name : ''}
                    onChange={(e) => {
                        handlechange(e)
                    }} />

                <lable for=" password">password:</lable>
                <input type="password" value={data.Password ? data.Password : ''} Name='Password' onChange={(e) => {
                    handlechange(e)
                }} />
            </div>
            <div>
                <button onClick={() => {
                    localStorage.setItem('data', (JSON.stringify(data)))
                    setData({})

                }}>
                    Submit
                </button>

            </div>

            <div>
                <button onClick={() => {
                    let ans = localStorage.getItem('data', data)
                    setData(JSON.parse(ans))

                }}>
                    getItem
                </button>
            </div>
            <div>
                <button onClick={() => {

                    localStorage.removeItem('data')
                }}>
                    Remove Items
                </button>
            </div>

            <div>
                <button onClick={() => {
                    localStorage.clear()
                }}>
                    Clear
                </button>
            </div>



        </div>

    )
}
export default UseEfct