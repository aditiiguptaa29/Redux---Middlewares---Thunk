import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Login from './pages/Login'
import Posts from './pages/Posts'
import ProtectedRoute from './components/ProtectedRoute'


export default function App(){
const isAuth = useSelector((s) => s.auth.isAuth)


return (
<Routes>
<Route path="/login" element={<Login />} />


<Route
path="/posts"
element={
<ProtectedRoute>
<Posts />
</ProtectedRoute>
}
/>


{/* root redirect: if logged in -> /posts else -> /login */}
<Route
path="/"
element={isAuth ? <Navigate to="/posts" replace /> : <Navigate to="/login" replace />}
/>


{/* fallback */}
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
)
}