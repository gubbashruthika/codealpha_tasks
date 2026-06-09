import { useState } from 'react';
import { createPost } from '../services/api';
import { useAuth } from '../context/AuthContext';

const categories = ['Update', 'Hiring', 'Project', 'Learning', 'Question'];

const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    title: '',
    content: '',
    category: 'Update',
    tags: '',
    visibility: 'Public',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.content.trim()) return;
    setLoading(true);
    try {
      const payload = {
        ...form,
        tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      };
      const { data } = await createPost(payload);
      onPostCreated({ ...data, commentCount: 0 });
      setForm({ title: '', content: '', category: 'Update', tags: '', visibility: 'Public' });
    } catch {
      alert('Failed to create post');
    }
    setLoading(false);
  };

  return (
    <section className="composer">
      <div className="composer-heading">
        <div>
          <h2 className="section-title">Create a post</h2>
          <p className="muted">Publish updates, questions, projects, hiring posts, or learning notes.</p>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="composer-row">
          <div className="small-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <textarea
            name="content"
            placeholder="Share an insight, hiring update, project win, or question with your network."
            value={form.content}
            onChange={handleChange}
            rows={4}
          />
        </div>

        <input
          className="search-input"
          name="title"
          placeholder="Optional post headline"
          value={form.title}
          onChange={handleChange}
          style={{ marginTop: 12 }}
        />

        <div className="composer-tools">
          <select name="category" value={form.category} onChange={handleChange}>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <input
            name="tags"
            placeholder="Skills or topics, comma separated"
            value={form.tags}
            onChange={handleChange}
          />
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default CreatePost;
