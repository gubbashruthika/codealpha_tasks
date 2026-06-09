import { useState } from 'react';
import { Link } from 'react-router-dom';
import { likePost, deletePost } from '../services/api';
import { useAuth } from '../context/AuthContext';
import CommentBox from './CommentBox';

const formatDate = (value) => new Date(value).toLocaleDateString(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

const PostCard = ({ post, onDelete }) => {
  const { user } = useAuth();
  const initialLiked = post.likes?.some((id) => id === user?._id || id?._id === user?._id);
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [liked, setLiked] = useState(initialLiked);
  const [showComments, setShowComments] = useState(false);
  const [commentCount, setCommentCount] = useState(post.commentCount || 0);

  const handleLike = async () => {
    try {
      const { data } = await likePost(post._id);
      setLikes(data.likes);
      setLiked(data.liked);
    } catch {
      alert('Failed to update reaction');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await deletePost(post._id);
      onDelete(post._id);
    } catch {
      alert('Failed to delete post');
    }
  };

  return (
    <article className="post-card">
      <div className="post-head">
        <div className="small-avatar">{post.author?.name?.[0]?.toUpperCase()}</div>
        <div style={{ flex: 1 }}>
          <Link to={`/profile/${post.author?._id}`} className="post-author">
            {post.author?.name}
          </Link>
          <p className="post-meta">
            {post.author?.headline || post.author?.company || 'Professional member'} · {formatDate(post.createdAt)}
          </p>
        </div>
        {user?._id === post.author?._id && (
          <button onClick={handleDelete} className="danger-button" title="Delete post">Delete</button>
        )}
      </div>

      <div className="badge-list">
        <span className="badge">{post.category || 'Update'}</span>
        {(post.tags || []).slice(0, 4).map((tag) => <span key={tag} className="badge teal">{tag}</span>)}
        <span className="badge gold">{post.visibility || 'Public'}</span>
      </div>

      {post.title && <h3 className="post-title">{post.title}</h3>}
      <p className="post-content">{post.content}</p>
      {post.image && <img src={`http://localhost:5001/uploads/${post.image}`} alt="Post attachment" style={{ width: '100%', borderRadius: 8, marginTop: 12 }} />}

      <div className="post-actions">
        <button onClick={handleLike} className={`action-button ${liked ? 'active' : ''}`}>
          {liked ? 'Liked' : 'Like'} · {likes}
        </button>
        <button onClick={() => setShowComments(!showComments)} className="action-button">
          Comment · {commentCount}
        </button>
        <button className="action-button" onClick={() => navigator.clipboard?.writeText(window.location.href)}>
          Share
        </button>
      </div>

      {showComments && <CommentBox postId={post._id} onCommentAdded={() => setCommentCount(commentCount + 1)} />}
    </article>
  );
};

export default PostCard;
