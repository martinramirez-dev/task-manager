import { configureStore } from '@reduxjs/toolkit';
import tasksSlice from './tasksSlice';
import usersSlice from './usersSlice';

const store = configureStore({
    reducer: { taskList: tasksSlice, userList: usersSlice }
});

export default store;