import '../styles/item.css'

export default function Item({ task, toggleTask, deleteTask }) {
    return (
        <>
            <div className="todo-item__container">
                <div className="todo-item__field">
                    <input type="checkbox" name="task-name" checked={task.isCompleted} onChange={() => toggleTask(task.id)} />
                    <span className={`task-name__${task.isCompleted ? "toggled" : ""}`}>{task.name}</span>
                </div>
                <div className="todo-item__button-contianer">
                    <button className="todo-item__button" onClick={() => deleteTask(task.id)}>Delete Task</button>
                </div>
            </div>
        </>
    );
}
