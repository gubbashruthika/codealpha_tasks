import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await loginUser(form);
      login(data);
      navigate('/feed');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Login failed because the backend server is not running. Start the backend, then try again.'
      );
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <span className="badge">Nexora</span>
        <h1 style={{ marginTop: 14 }}>A polished network for profiles, posts, comments, follows, and opportunities.</h1>
        <p>Sign in to manage your profile, react to posts, follow professionals, and discover industry conversations.</p>
        <div className="badge-list">
          <span className="badge teal">Professional feed</span>
          <span className="badge gold">People discovery</span>
          <span className="badge">Profile analytics</span>
        </div>
      </section>

      <section className="auth-card">
        <h2>Welcome back</h2>
        <p className="muted">Continue building your professional presence.</p>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button className="primary-button" type="submit">Login</button>
        </form>
        <p className="muted" style={{ marginTop: 16 }}>
          New here? <Link to="/register" style={{ color: 'var(--blue)', fontWeight: 800 }}>Create an account</Link>
        </p>
      </section>
    </main>
  );
};

export default Login;
