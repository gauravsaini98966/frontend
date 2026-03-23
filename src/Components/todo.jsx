import React, { useState } from 'react'

const todo = () => {
    const [task, setTask] = useState("")
    const [todo, setTodo] = useState([])
    const addTask = () => {
        if (task.trim() === "") return; // empty task prevent

        const newTask = {
            id: Date.now(),
            text: task,
        };

        setTodo([...todo, newTask]); // add to list
        console.log(todo)
        setTask(""); // clear input
    };
    const deleteTask=(id)=>{
       
        
    }
    return (
        <div>
            <input type="text" value={task} onChange={(e) => setTask(e.target.value)} />
            <button onClick={addTask} >Add task</button>

            <ul>
                {todo.map((item) => (
                    <li key={item.id}>{item.text}
                        <button onClick={deleteTask(item.id)} >delete</button>
                    </li>

                )


                )
                }

            </ul>
        </div>
    )
}

export default todo