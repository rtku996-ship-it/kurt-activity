import { useState } from 'react'

function TodoItem({ todo, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  const handleToggle = () => {
    onUpdate(todo.id, { completed: !todo.completed })
  }

  const handleSave = () => {
    if (!editTitle.trim()) return
    onUpdate(todo.id, { title: editTitle })
    setEditing(false)
  }

  const handleCancel = () => {
    setEditTitle(todo.title)
    setEditing(false)
  }

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
      />
      {editing ? (
        <>
          <input
            className="edit-input"
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          <button className="save-btn" onClick={handleSave}>Save</button>
          <button className="delete-btn" onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          <span
            className={`title ${todo.completed ? 'completed' : ''}`}
          >
            {todo.title}
          </span>
          <button className="edit-btn" onClick={() => setEditing(true)}>Edit</button>
          <button className="delete-btn" onClick={() => onDelete(todo.id)}>Delete</button>
        </>
      )}
    </li>
  )
}

export default TodoItem
