import { useSelector, useDispatch } from "react-redux"
import AddForm from "./AddForm";
import { deleteTodo } from "../features/todo/todoSlice";
export default function Todo(){
    const todos = useSelector((state) => state.todos)
    console.log(todos);
    const dispatch = useDispatch()

    const delHandler = (id) => {
        dispatch(deleteTodo(id));
    }
    return (
        <>
            <h3 className="fun-title">Todos ✨</h3>
            <AddForm/>
            <ul className="fun-list">
                {todos.map((todo) => (
                    <li className="fun-item" key={todo.id}>
                        <span>{todo.task}</span>
                        <button className="fun-delete" onClick={() => delHandler(todo.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </>
    )
}