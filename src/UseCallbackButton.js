import React from "react";
function UseCallbackButton(props){
    console.log("useCallbackButton",props.text)
    return(
        <div>
            <button onClick={()=>{
                props.value()
            }}>
                Increment{props.text}
            </button>
        </div>
    )
}
export default React.memo(UseCallbackButton)
