import { useState } from 'react';
import { commentAPI } from '../services/api';
import '../styles/Modal.css';

const priorityColors = { low: '#22c55e', medium: '#f59e0b', high: '#ef4444' };

const TaskDetailModal = ({ task, onClose, onStatusChange, socket }) => {
  const [comments, setComments] = useState(task.comments || []);
  const [commentText, setCommentText] = useState('');

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const response = await commentAPI.createComment({ text: commentText, taskId: task._id });
      setComments((prev) => [response.data, ...prev]);
      socket?.emit('commentAdded', {
        projectId: task.project?._id || task.project,
        taskId: task._id,
        commentId: response.data._id
      });
      setCommentText('');
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  const handleStatusChange = async (e) => {
    if (onStatusChange) {
      onStatusChange(task._id, e.target.value);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{task.title}</h2>
          <button className="close-btn" onClick={onClose}>X</button>
        </div>

        <div className="task-detail-body">
          <p className="task-detail-description">{task.description || 'No description available.'}</p>
          <div className="task-detail-meta">
            <span>Status:</span>
            <select value={task.status} onChange={handleStatusChange}>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="task-detail-meta">
            <span>Priority:</span>
            <strong style={{ color: priorityColors[task.priority] }}>{task.priority}</strong>
          </div>
          <div className="task-detail-meta">
            <span>Assigned:</span>
            <strong>{task.assignee?.name || 'Unassigned'}</strong>
          </div>
          {task.dueDate && (
            <div className="task-detail-meta">
              <span>Due:</span>
              <strong>{new Date(task.dueDate).toLocaleDateString()}</strong>
            </div>
          )}
        </div>

        <div className="task-comments">
          <h3>Comments</h3>
          <form className="comment-form" onSubmit={handleComment}>
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              rows="3"
            />
            <button className="btn-submit" type="submit">Send</button>
          </form>

          <div className="comments-list">
            {comments.length === 0 ? (
              <p className="empty-text">No comments yet.</p>
            ) : (
              comments.map((comment) => (
                <div key={comment._id} className="comment-card">
                  <div className="comment-header">
                    <span>{comment.author?.name || 'Unknown'}</span>
                    <small>{new Date(comment.createdAt).toLocaleString()}</small>
                  </div>
                  <p>{comment.text}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
