import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { logout } from './authSlice'


export const fetchPosts = createAsyncThunk(
'posts/fetchPosts',
async (_, { rejectWithValue }) => {
try {
const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
if (!res.ok) throw new Error('Failed to fetch posts')
const data = await res.json()
return data
} catch (err) {
return rejectWithValue(err.message)
}
}
)


const initialState = {
posts: [],
loading: false,
error: null
}


const postsSlice = createSlice({
name: 'posts',
initialState,
reducers: {
addPost(state, action) {
// payload: { title, body }
const nextId = state.posts.length ? Math.max(...state.posts.map(p => p.id)) + 1 : 1
state.posts.unshift({ id: nextId, ...action.payload })
},
editPost(state, action) {
// payload: { id, title, body }
const idx = state.posts.findIndex(p => p.id === action.payload.id)
if (idx >= 0) {
state.posts[idx] = { ...state.posts[idx], title: action.payload.title, body: action.payload.body }
}
},
deletePost(state, action) {
// payload: id
state.posts = state.posts.filter(p => p.id !== action.payload)
},
clearPosts(state) {
state.posts = []
state.loading = false
state.error = null
}
},
extraReducers: (builder) => {
builder
.addCase(fetchPosts.pending, (state) => {
state.loading = true
state.error = null
})
.addCase(fetchPosts.fulfilled, (state, action) => {
state.loading = false
state.posts = action.payload
})
.addCase(fetchPosts.rejected, (state, action) => {
state.loading = false
state.error = action.payload || action.error.message
})
// clear posts on logout
.addCase(logout, (state) => {
state.posts = []
state.loading = false
state.error = null
})
}
})


export const { addPost, editPost, deletePost, clearPosts } = postsSlice.actions
export default postsSlice.reducer