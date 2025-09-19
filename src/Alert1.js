import React from 'react'
function Alert1() {
    const [Plus, setPlus] = React.useState(10);
    const [Name, setName]= React.useState('');
    const [surName, setsurName]= React.useState('');


    const handleClick = () => {
        if (Plus ) {
            setPlus(Plus + 5)
        }

    }
    const handlechange = (e) => {
        setName(e.target.value)
    }
    const handlesurNamechange = (e) => {
        setsurName(e.target.value)
    }
    
    return (
        <div>

            <div>
            <button type="button" class="btn btn-primary" onClick={() => {
                
                handleClick()
            }}> + </button>
            {Plus}
            </div>
<div>
<input type="text" onChange={(e) => {
                        handlechange(e)
                    }} />
                    <input type="text" onChange={(e) => {
                        handlesurNamechange(e)
                    }} />
            </div>
            Helloo,{Name}{surName}

</div>

        
    )
}
export default Alert1