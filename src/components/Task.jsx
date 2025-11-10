import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { editTask, toggleTask } from '../features/tasks/tasksSlice'

const Task = ({ task }) => {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.description)

  useEffect(() => {
    if (!isEditing) {
      setDraft(task.description)
    }
  }, [task.description, isEditing])

  const handleToggle = () => {
    dispatch(toggleTask(task.id))
  }

  const handleEdit = (event) => {
    event.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed) return
    dispatch(editTask({ id: task.id, description: trimmed }))
    setIsEditing(false)
  }

  const handleCancel = () => {
    setDraft(task.description)
    setIsEditing(false)
  }

  return (
    <li className={`task ${task.isDone ? 'done' : ''}`}>
      <div className="task-main">
        <input type="checkbox" checked={task.isDone} onChange={handleToggle} />
        {isEditing ? (
          <form onSubmit={handleEdit} className="task-edit">
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button type="submit">Save</button>
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </form>
        ) : (
          <span>{task.description}</span>
        )}
      </div>
      {!isEditing && (
        <button type="button" onClick={() => setIsEditing(true)}>
          Edit
        </button>
      )}
    </li>
  )
}

export default Task

