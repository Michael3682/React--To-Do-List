import { useState, useEffect } from 'react'
import Form from "./components/Form.jsx"
import List from "./components/List.jsx"
import './styles/app.css'

export default function App() {

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks')
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error(error);
      localStorage.removeItem('tasks');
      return [];
    }
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (taskName) => {
    const newTask = {
      id: Date.now(),
      name: taskName,
      isCompleted: false
    }
    setTasks([newTask, ...tasks])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    )
  }

  return (
    <>
      <div className="todo-app__container">
        <h1 className="todo-app__title">To-Do List</h1>
        <div className="todo-app__contents">
          <Form addTask={addTask} />
          <List tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
        </div>
      </div>
    </>
  )
}
