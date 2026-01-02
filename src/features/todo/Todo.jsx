import { useState } from 'react'
import { useSelector, useDispatch } from "react-redux"
import { addTodo, deleteTodo, updateTodo, clearTodos, toggleTodo } from './todoSlice';
const Todo = () => {
    const [inputText, setInputText] = useState("");
    const [editId, setEditId] = useState(null);

    const todos = useSelector(state => state.todo.todos);
    const dispatch = useDispatch();

    const handleAddTodo = () => {
        if (inputText.trim() === "") return;

        if (editId === null) {
            dispatch(addTodo(inputText));
        }
        else {
            dispatch(updateTodo({ editId, inputText }));
            setEditId(null);
        }
        setInputText("");
    }

    const handleDeleteTodo = id => {
        dispatch(deleteTodo(id));
    }

    const handleClearTodo = () => {
        dispatch(clearTodos());
    }

    const handleToggleTodo = id => {
        dispatch(toggleTodo(id))
    }
    const handleUpdate = todo => {
        setEditId(todo.id)
        setInputText(todo.todoText)
    }

    return (
        <div>
            <h1>Todo List</h1>
            <input type="text" value={inputText} onChange={e => setInputText(e.target.value)} />
            <button onClick={handleAddTodo}>{editId ? "Update Todo" : "Add Todo"}</button>
            <button onClick={handleClearTodo}>Clear All Todos</button>
            {todos.map((todo) => {
                return (
                    <div key={todo.id}>
                        <input type="checkbox" onChange={() => handleToggleTodo(todo.id)} checked={todo.completed} />
                        <span style={{ textDecoration: todo.completed && "line-through" }}>{todo.todoText}</span>
                        <button onClick={() => handleUpdate(todo)}>Update Todo</button>
                        <button onClick={() => handleDeleteTodo(todo.id)}>Delete Todo</button>
                    </div>
                )
            })}
        </div>
    )
}

export default Todo