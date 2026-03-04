// this file consists of all the reducers
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: "abc", task: "demo-task", isDone: false }],
};

export const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: nanoid(),
        task: action.payload,
        isDone: false,
      };
      state.todos.push(newTodo);
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    markAsDone : (state, action) => {
        state.todos = state.todos.map((todo) => {
            if(todo.id === action.payload){
                todo.isDone = !todo.isDone; // if true then false, if false then true
            }
        })
    }
  },
});

// exporting
export const {addTodo, deleteTodo, markAsDone} = todoSlice.actions; // this line helps redux toolkit to genertae action creators
export default todoSlice.reducer;