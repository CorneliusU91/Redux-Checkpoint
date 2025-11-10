import { useDispatch, useSelector } from 'react-redux'
import Task from './Task'
import {
  selectFilter,
  selectFilteredTasks,
  setFilter,
} from '../features/tasks/tasksSlice'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'done', label: 'Done' },
  { id: 'not', label: 'Not Done' },
]

const ListTask = () => {
  const dispatch = useDispatch()
  const tasks = useSelector(selectFilteredTasks)
  const filter = useSelector(selectFilter)

  return (
    <div className="task-list">
      <div className="task-filters">
        {filters.map((option) => (
          <button
            key={option.id}
            className={filter === option.id ? 'active' : ''}
            type="button"
            onClick={() => dispatch(setFilter(option.id))}
          >
            {option.label}
          </button>
        ))}
      </div>
      {tasks.length === 0 ? (
        <p className="empty-state">No tasks to display.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default ListTask

