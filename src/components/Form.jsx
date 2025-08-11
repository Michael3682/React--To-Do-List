import { useState } from 'react'
import '../styles/form.css'

export default function Form({ addTask }) {
    const [newTask, setNewTask] = useState("")

    const handleForm = (e) => {
        e.preventDefault()

        if (!newTask || newTask.trim() === "") return
        addTask(newTask)

        setNewTask("")
    }

    return (
        <>
            <form className="todo-form__container" onSubmit={handleForm}>
                <div className="todo-form__fields-container">
                    <input type="text" name="task" id="task" value={newTask} onChange={e => setNewTask(e.target.value)} placeholder='Enter task name' />
                </div>
                <div className="todo-form__button-container">
                    <button type='submit' className="todo-form__button">Add Task</button>
                </div>
            </form>
        </>
    )
}
