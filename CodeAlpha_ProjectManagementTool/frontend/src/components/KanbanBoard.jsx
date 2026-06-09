import { useState } from 'react';
import { taskAPI } from '../services/api';
import TaskCard from './TaskCard';
import CreateTaskModal from './CreateTaskModal';
import '../styles/KanbanBoard.css';

const COLUMNS = [
  { id: 'todo', label: 'To Do', color: '#2563eb' },
  { id: 'in-progress', label: 'In Progress', color: '#f59e0b' },
  { id: 'done', label: 'Done', color: '#16a34a' },
];

const KanbanBoard = ({ projectId, tasks, setTasks, members = [], socket }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskAPI.updateTaskStatus(taskId, { status: newStatus });
      const updatedTasks = tasks.map((task) => (
        task._id === taskId ? { ...task, status: newStatus } : task
      ));
      setTasks(updatedTasks);
      socket?.emit('taskStatusChanged', { taskId, status: newStatus, projectId });
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await taskAPI.deleteTask(taskId);
      setTasks(tasks.filter((task) => task._id !== taskId));
      socket?.emit('taskDeleted', { taskId, projectId });
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleTaskCreated = (newTask) => {
    setTasks([newTask, ...tasks]);
    setShowCreateModal(false);
    socket?.emit('taskCreated', { task: newTask, projectId });
  };

  return (
    <section className="kanban-container">
      <div className="kanban-header">
        <h2>Board</h2>
        <button className="btn-create-task" onClick={() => setShowCreateModal(true)}>
          + New Task
        </button>
      </div>

      <div className="kanban-board">
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.id);
          return (
            <div key={column.id} className="kanban-column">
              <div className="column-header" style={{ borderBottomColor: column.color }}>
                <span className="column-title">{column.label}</span>
                <span className="task-count" style={{ backgroundColor: column.color }}>
                  {columnTasks.length}
                </span>
              </div>
              <div className="task-list">
                {columnTasks.length === 0 ? (
                  <div className="empty-state">No tasks here</div>
                ) : (
                  columnTasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onStatusChange={handleStatusChange}
                      onDelete={handleDelete}
                      socket={socket}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showCreateModal && (
        <CreateTaskModal
          projectId={projectId}
          members={members}
          onClose={() => setShowCreateModal(false)}
          onTaskCreated={handleTaskCreated}
        />
      )}
    </section>
  );
};

export default KanbanBoard;
