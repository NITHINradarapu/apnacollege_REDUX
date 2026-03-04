import { useState } from "react"
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";
export default function AddForm(){
    const [task, setTask] = useState("")
    const dispatch = useDispatch()
    const submitHandler = (e) => {
        e.preventDefault()
        console.log(task);
        dispatch(addTodo(task))
        setTask("");
    }
    return(
        <>
            <form onSubmit={submitHandler} className="fun-form">
            <input className="fun-input" placeholder="Add Task" onChange={(e) => setTask(e.target.value)} value={task}/>
            <button className="fun-btn">Add 😎</button>
            </form>
        </>
    )
}