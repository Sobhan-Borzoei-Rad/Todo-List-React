import { useState } from "react";
import "./TodoList.css";

function TodoList({ projectName }) {
    const [tasks, setTasks] = useState([
        { id: 1, title: "Learn React", completed: false },
        { id: 2, title: "Practice JavaScript", completed: true },
        { id: 3, title: "Build Todo List", completed: false }
    ]);

    const [newTask, setNewTask] = useState('');

    const [editingId, setEditingId] = useState(null);

    const [editingTitle, setEditingTitle] = useState('');

    const addTask = () => {
        if (!newTask.trim()) return;

        setTasks(prev => [
            ...prev,
            {
                id: Math.max(0, ...prev.map(task => task.id)) + 1,
                title: newTask.trim(),
                completed: false,
            }
        ]);

        setNewTask('');
    };

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    const toggleTask = (id) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    };

    const remainingTasks = tasks.filter(task => !task.completed).length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const allTasks = tasks.length;

    const saveTask = (id) => {
        if(!editingTitle.trim()) return;

        setTasks(prev =>
            prev.map(task => {
                return task.id === id
                    ? { ...task, title: editingTitle.trim() }
                    : task
            })
        )
        setEditingId(null);
        editingTitle('');
    }

    return (
        <div className="todo-container">
            <h1 className="todo-title">{projectName}</h1>

            <div className="todo-stats">
                <div className="stat-card">
                    <span>All Tasks</span>
                    <strong>{allTasks}</strong>
                </div>

                <div className="stat-card">
                    <span>Remaining</span>
                    <strong>{remainingTasks}</strong>
                </div>

                <div className="stat-card">
                    <span>Completed</span>
                    <strong>{completedTasks}</strong>
                </div>
            </div>

            <div className="task-list">
                {tasks.map(task => (
                    <div
                        key={task.id}
                        className={`task-card ${task.completed ? "completed" : ""}`}
                    >
                        <div className="task-info">
                            {
                                editingId === task.id ? (
                                    <>
                                        <input
                                            type="text"
                                            value={editingTitle}
                                            onChange={(event) => setEditingTitle(event.target.value)}
                                        />

                                        <button onClick={() => saveTask(task.id)}>Save</button>

                                    </>
                                ) : (
                                    <h2>Task: {task.title}</h2>
                                )
                            }

                            <p>
                                {task.completed
                                    ? "Completed ✅"
                                    : "Pending ❌"}
                            </p>
                        </div>

                        <div className="task-actions">
                            <button
                                className="toggle-btn"
                                onClick={() => toggleTask(task.id)}
                            >
                                Toggle Status
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteTask(task.id)}
                            >
                                Remove
                            </button>

                            <button
                                className="edit-btn"
                                onClick={() => {
                                    setEditingId(task.id);
                                    setEditingTitle(task.title);
                                }}
                            >
                                Edit
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="add-task">
                <input
                    type="text"
                    placeholder="Enter a new task..."
                    value={newTask}
                    onChange={(event) => setNewTask(event.target.value)}
                />

                <button onClick={addTask}>Add Task +</button>
            </div>
        </div>
    );
}

export default TodoList;
