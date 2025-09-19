import React from 'react'
function Alert() {
    const [count, setCount] = React.useState(0);
    const [Name, setName]= React.useState('');


    const handleClick = () => {
        if (count < 10) {
            setCount(count + 1)
        }
    }
    const minClick = () => {
        if (count > 0) {
            setCount(count - 1)
        }
    }
   
    const handlechange = (e) => {
        setName(e.target.value)
    }
    return (
        <div>
            <button type="button" class="btn btn-primary" onClick={() => {
                // alert('clicked ')
                handleClick()
            }}> + </button>
            {count}
            <button class="btn btn-primary" onClick={() => {
                minClick()
            }}>
                -
            </button>
            <div>
            <input type="text" onChange={(e) => {
                        handlechange(e)
                    }} />
            </div>
            Helloo,{Name}

        </div>
    )
}
export default Alert