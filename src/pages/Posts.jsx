import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addPost, deletePost } from '../store/slices/postsSlice'
import { logout } from '../store/slices/authSlice'
import PostItem from '../components/PostItem'
import Spinner from '../components/Spinner'
import { useNavigate } from 'react-router-dom'

export default function Posts() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { posts, loading, error } = useSelector((s) => s.posts)
  const currentUser = useSelector((s) => s.auth.currentUser)

  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const handleAdd = () => {
    if (!title.trim() || !body.trim()) return
    dispatch(addPost({ title: title.trim(), body: body.trim() }))
    setTitle('')
    setBody('')
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div className="container">
      {/* Header with Logout */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <h2>Posts</h2>
        <div>
          <span style={{ marginRight: 8 }}>Hi, {currentUser?.username}</span>
          <button className="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Add Post */}
      <div className="card" style={{ marginBottom: 12 }}>
        <h3>Add Post</h3>
        <div style={{ display: 'grid', gap: 8 }}>
          <input
            className="input"
            placeholder="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="input"
            placeholder="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="button primary" onClick={handleAdd}>
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="card">
        <h3>Posts List</h3>
        {loading && <Spinner />}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && posts.length === 0 && <p>No posts yet.</p>}
        <div>
          {posts.map((p) => (
            <PostItem
              key={p.id}
              post={p}
              onDelete={() => dispatch(deletePost(p.id))}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
