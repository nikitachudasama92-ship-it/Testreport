import react, { useState, useEffect } from "react";
function New() {
    const [data, setdata] = useState({})
    useEffect(() => {
        console.log('useeffect')
    }, [data]);


    const handlechange = (e) => { setdata({ ...data, [e.target.name]: e.target.value }) }

    console.log('data', data)

    return (
        <div>
            <div>
                <label>Address</label>
                <input type="text" name="name" value={data.name ? data.name : ''} onChange={(e) => { handlechange(e) }} />
                <label> Mobile</label>
                <input type="number" name="mob" value={data.mob ? data.mob : ''} onChange={(e) => { handlechange(e) }} />
            </div>
            <div>
                <button onClick={() => {
                    localStorage.setItem('data', (JSON.stringify(data)))
                    setdata({})

                }}>
                    Submit
                </button>

            </div>
            <div>
                <button onClick={() => {
                    let ans = localStorage.getItem('data', data)
                    setdata(JSON.parse(ans))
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
export default New
