import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'


// loginUser thunk: checks credentials against users stored in usersSlice
export const loginUser = createAsyncThunk(
'auth/loginUser',
async ({ username, password }, { getState, rejectWithValue }) => {
const users = getState().users.users
const found = users.find(u => u.username === username && u.password === password)
if (found) {
// return minimal user info
return { id: found.id, username: found.username }
}
return rejectWithValue('Invalid username or password')
}
)


const initialState = {
isAuth: false,
currentUser: null,
error: null
}


const authSlice = createSlice({
name: 'auth',
initialState,
reducers: {
logout(state) {
state.isAuth = false
state.currentUser = null
state.error = null
}
},
extraReducers: (builder) => {
builder
.addCase(loginUser.pending, (state) => {
state.error = null
})
.addCase(loginUser.fulfilled, (state, action) => {
state.isAuth = true
state.currentUser = action.payload
state.error = null
})
.addCase(loginUser.rejected, (state, action) => {
state.isAuth = false
state.currentUser = null
state.error = action.payload || action.error.message
})
}
})


export const { logout } = authSlice.actions
export default authSlice.reducer