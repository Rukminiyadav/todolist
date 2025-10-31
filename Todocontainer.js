import React from "react";
import Todo from "./Todo";

function Todocontainer({ todos , delTodo }) {
    return (
        <div className="container">
            {todos.map((todo, index) => (
               // <div className="todo" key={index}>
                    <Todo todo={todo} index={index} delTodo={delTodo} />
              //  </div>
            ))}
        </div>
    );
}

export default Todocontainer;
