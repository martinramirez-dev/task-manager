import { createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
    name: 'tasks',
    initialState: { tasks: [] },
    reducers: {
        addTask: (state, action) => {
            state.tasks = action.payload;
        },

        toggleTask: (state, action) =>{
            state.tasks = state.tasks.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t);
        }, 

        removeTask: (state, action) =>{
            state.tasks = state.tasks.filter(t => t.id !== action.payload);
        },

        editTask: (state, action) =>{
            state.tasks = state.tasks.map(t => t.id === action.payload.id ? { ...t, title: action.payload.title } : t);
        },
    }
});

export const { addTask, toggleTask, removeTask, editTask } = tasksSlice.actions;
export default tasksSlice.reducer;