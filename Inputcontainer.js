import React from "react";

function Inputcontainer({ inputVal, writeTodo , addTodo}) {
    return (
        <div className="Input-container">
            <input type="text" value={inputVal} onChange={writeTodo} />
            <button onClick={addTodo}>+</button>
        </div>
    );
}

export default Inputcontainer;