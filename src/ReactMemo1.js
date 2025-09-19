import React from "react";
function ReactMemo1(props){
    return(
        <div>
          Hello Nikita {props.name}
        </div>
    )
}
export default React.memo(ReactMemo1) 