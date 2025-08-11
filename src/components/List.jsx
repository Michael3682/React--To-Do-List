import Item from "./Item.jsx"
import '../styles/list.css'

export default function List({ tasks, toggleTask, deleteTask }) {
    return (
        <>
            <div className="todo-items__container">
                {tasks.map(task => (
                    <Item
                        key={task.id}
                        task={task}
                        toggleTask={toggleTask}
                        deleteTask={deleteTask}
                    />
                ))}
            </div>
        </>
    )
}