import { createSlice, nanoid } from '@reduxjs/toolkit'

const filters = {
  all: () => true,
  done: (task) => task.isDone,
  not: (task) => !task.isDone,
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    filter: 'all',
  },
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare(description) {
        return {
          payload: {
            id: nanoid(),
            description,
            isDone: false,
          },
        }
      },
    },
    toggleTask(state, action) {
      const task = state.items.find((item) => item.id === action.payload)
      if (task) {
        task.isDone = !task.isDone
      }
    },
    editTask(state, action) {
      const { id, description } = action.payload
      const task = state.items.find((item) => item.id === id)
      if (task) {
        task.description = description
      }
    },
    setFilter(state, action) {
      state.filter = action.payload
    },
  },
})

export const selectFilteredTasks = (state) =>
  state.tasks.items.filter(filters[state.tasks.filter])

export const selectFilter = (state) => state.tasks.filter

export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions

export default tasksSlice.reducer

