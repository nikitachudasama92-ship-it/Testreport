import React from "react";
function UseCallbackValue(Props){
    console.log('useCallbackvalue',Props.text)
    return(
        <div>
            {Props.value}

        </div>
    )
}
export default React.memo(UseCallbackValue)