import { useState, useEffect } from 'react';
import { getComments, addComment } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CommentBox = ({ postId, onCommentAdded }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    getComments(postId).then(({ data }) => setComments(data)).catch(() => {});
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const { data } = await addComment(postId, { content: text });
      setComments([data, ...comments]);
      setText('');
      onCommentAdded?.();
    } catch {
      alert('Failed to add comment');
    }
  };

  return (
    <div className="comment-box">
      <form onSubmit={handleSubmit} className="comment-form">
        <div className="small-avatar">{user?.name?.[0]?.toUpperCase()}</div>
        <input
          className="comment-input"
          placeholder="Add a thoughtful comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="primary-button" type="submit">Post</button>
      </form>

      {comments.map((comment) => (
        <div key={comment._id} className="comment-row">
          <div className="small-avatar">{comment.author?.name?.[0]?.toUpperCase()}</div>
          <div>
            <strong>{comment.author?.name}</strong>
            <p className="muted">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommentBox;
