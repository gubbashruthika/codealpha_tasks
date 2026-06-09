import { useState } from 'react';
import TaskDetailModal from './TaskDetailModal';
import '../styles/TaskCard.css';

const priorityColors = { low: '#16a34a', medium: '#f59e0b', high: '#dc2626' };

const TaskCard = ({ task, onStatusChange, onDelete, onClick, socket }) => {
  const [showDetail, setShowDetail] = useState(false);
  const statuses = ['todo', 'in-progress', 'done'];

  const handleClick = () => {
    if (onClick) {
      onClick(task);
    } else {
      setShowDetail(true);
    }
  };

  return (
    <>
      <article className="task-card" onClick={handleClick}>
        <div className="task-header">
          <span className="priority-badge" style={{ background: priorityColors[task.priority] }}>
            {task.priority}
          </span>
          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (window.confirm('Delete this task?')) {
                onDelete(task._id);
              }
            }}
          >
            Delete
          </button>
        </div>
        <p className="task-title">{task.title}</p>
        {task.assignee && (
          <p className="task-assigned">Assigned to {task.assignee.name}</p>
        )}
        {task.dueDate && (
          <p className="task-due">Due {new Date(task.dueDate).toLocaleDateString()}</p>
        )}
        <select
          className="status-select"
          value={task.status}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          {statuses.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </article>

      {showDetail && (
        <TaskDetailModal
          task={task}
          onClose={() => setShowDetail(false)}
          onStatusChange={onStatusChange}
          socket={socket}
        />
      )}
    </>
  );
};

export default TaskCard;
