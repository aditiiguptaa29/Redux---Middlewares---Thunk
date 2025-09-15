import React, { useState } from 'react'
import EditModal from './EditModal'

export default function PostItem({ post, onDelete }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="post">
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="button" onClick={() => setOpen(true)}>
          Edit
        </button>
        <button className="button danger" onClick={onDelete}>
          Delete
        </button>
      </div>

      {open && <EditModal post={post} onClose={() => setOpen(false)} />}
    </div>
  )
}
