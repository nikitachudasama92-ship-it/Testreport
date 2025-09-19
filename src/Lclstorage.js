import React from 'react'

function Lclstorage() {
    const [Name, setName] = React.useState('');
    const [Password, setPassword] = React.useState('');
    const handlechange = (e) => {
        setName(e.target.value)
    }
    const handlepasswordchange = (e) => {
        setPassword(e.target.value)
    }

    return (
        <div >
            <lable for="name">Name:</lable>
            <input type="text" Name='name' onChange={(e) => {
                handlechange(e)
            }
            } />
            <lable for=" password">password:</lable>
            <input type="password" Name='Password' onChange={(e) => {
                handlepasswordchange(e)
            }} />
            <div>
                <button onClick={() => {
                    localStorage.setItem('Name', Name)
                    localStorage.setItem('Password', Password)

                }}>
                    Submit
                </button>

            </div>
            <div>
                <button onClick={() => {
                    let result = localStorage.getItem('Name')
                    let result1 = localStorage.getItem('Password')
                    console.log(result, result1)
                }}>
                    get items
                </button>
            </div>
            <div>
                <button onClick={() => {
                    localStorage.removeItem('Name')
                    localStorage.removeItem('Password')
                    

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
export default Lclstorage