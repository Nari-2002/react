import React from 'react'
import { useState } from 'react'

function Todo() {
    const [todos, setTodos] = useState(['add','sub','mul','div'])
    function deleteTodo(i){
        let temp = [...todos]
        temp.splice(i,1)
        setTodos(temp)
    }
  return (
    <div>
        {
            todos.map((task,i)=>{
                return <li key={i}>{task}
                <button onClick={()=>deleteTodo(i)}>delete</button>
                </li>
            })
        }
    </div>
  )
}

export default Todo