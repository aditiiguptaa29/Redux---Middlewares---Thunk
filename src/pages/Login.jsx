import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../store/slices/authSlice'
import { fetchPosts } from '../store/slices/postsSlice'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const authError = useSelector((s) => s.auth.error)

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      // dispatch login; unwrap lets us catch errors
      await dispatch(loginUser({ username, password })).unwrap()

      // fetch posts only after login success
      dispatch(fetchPosts())

      // redirect to posts page
      navigate('/posts')
    } catch (err) {
      console.error('Login failed:', err)
      // error message is already stored in Redux (authError)
    }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 420, margin: '0 auto' }}>
        <h2>Login</h2>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 10 }}>
          <input
            className="input"
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="input"
            placeholder="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="button primary" type="submit">
            Login
          </button>
        </form>
        {authError && (
          <p style={{ color: 'red', marginTop: 12 }}>{authError}</p>
        )}

        <div style={{ marginTop: 12, fontSize: 13, color: '#666' }}>
          <strong>Demo users:</strong>
          <ul>
            <li>alice / 1234</li>
            <li>bob / abcd</li>
            <li>charlie / pass</li>
            <li>david / 1111</li>
            <li>eve / 2222</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
