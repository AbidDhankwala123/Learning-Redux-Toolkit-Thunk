import { createSlice, nanoid } from "@reduxjs/toolkit"

const initialState = {
    todos: []
}

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.todos = [...state.todos, { id: nanoid(), todoText: action.payload, completed: false }]
        },
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload)
        },
        clearTodos: () => initialState,
        toggleTodo: (state, action) => {
            state.todos = state.todos.map(todo => todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo)
        },
        updateTodo: (state, action) => {
            state.todos = state.todos.map(todo => todo.id === action.payload.editId ? { ...todo, todoText: action.payload.inputText } : todo)
        }
    }
})

export const { addTodo, deleteTodo, updateTodo, clearTodos, toggleTodo } = todoSlice.actions
export default todoSlice.reducer