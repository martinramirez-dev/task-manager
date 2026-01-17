import { createSlice } from '@reduxjs/toolkit';
import { nanoid } from '@reduxjs/toolkit';

const userSlice = createSlice({
    name: 'users',
    initialState: { users: JSON.parse(localStorage.getItem('users')) || [] },
    reducers: { 
        addUser: (state, action) => { state.users.push({ id: nanoid(), ...action.payload }) }
    }
});

export const { addUser } = userSlice.actions;
export default userSlice.reducer;