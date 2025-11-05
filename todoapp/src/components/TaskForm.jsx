import React from 'react';
import './TaskForm.css';   
import Tag from './Tag.jsx'; 

const TaskForm = () => {
    return (
        <header className="app_header">
        <form className="task_form">
            <input type="text" 
            name="task"
            placeholder="Enter task name" 
            className="task_input" />
            <div className="task_form_bottom_line">
                <div className="tags_container">
                    <Tag tagName="HTML"/>
                    <Tag tagName="CSS"/>
                    <Tag tagName="JavaScript"/>
                    <Tag tagName="React"/>  
                </div>
                <div>
                    <select name="status" className="task_status">
                        <option value="todo">To Do</option>
                        <option value="inProgress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                    <button type="submit "className="task_submit">
                        +Add Task
                    </button>
                </div>
                   
            </div>
            
        </form>
    </header>
    );
};
export default TaskForm;