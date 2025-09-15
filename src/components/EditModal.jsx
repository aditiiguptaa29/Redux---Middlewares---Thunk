import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { editPost } from '../store/slices/postsSlice'

export default function EditModal({ post, onClose }) {
  const [title, setTitle] = useState(post.title)
  const [body, setBody] = useState(post.body)
  const dispatch = useDispatch()

  const save = () => {
    if (!title.trim() || !body.trim()) return
    dispatch(editPost({ id: post.id, title: title.trim(), body: body.trim() }))
    onClose()
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Edit Post</h3>
        <input
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="input"
          rows={6}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <button className="button primary" onClick={save}>
            Save
          </button>
          <button className="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
