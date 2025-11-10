import './App.css'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

function App() {
  return (
    <div className="app">
      <header>
        <h1>Redux Todo</h1>
        <p>Track your tasks and filter by status.</p>
      </header>
      <main>
        <AddTask />
        <ListTask />
      </main>
    </div>
  )
}

export default App
