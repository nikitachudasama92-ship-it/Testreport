import React, { useState, useEffect } from 'react'
function Uefct() {
    const [count, setCount] = useState(0)
    const [name,setname]=useState()
    useEffect(() => {
    console.log('abc')
    }, [count, name])

    const handleclick = () => {
        if (count < 10) {
            setCount(count + 1)
        }
    }
    const minclick = () => {
        if (count > 0) {
            setCount(count - 1)
        }
    }

    const handlechange = (e) => {
        setname(e.target.value)
    }
    return (
        <div>
            <button onClick={() => { handleclick() }}>
                +
            </button>
            {count}
            <button onClick={() => { minclick() }}>
                -
            </button>
            <div>
                <input type='text' onChange={(e) => { handlechange(e) }} />
            </div>
        </div>
    )
}
export default Uefct