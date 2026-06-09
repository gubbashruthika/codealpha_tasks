import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../context/auth-context';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await loginUser(form);
      login(data);
      navigate('/lobby');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={s.page}>
      <section style={s.card}>
        <h1 style={s.title}>Video Rooms</h1>
        <p style={s.subtitle}>Sign in to join or create a room.</p>

        {error && <p style={s.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={s.form}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={s.input}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={s.input}
            required
          />
          <button type="submit" style={s.button} disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p style={s.footer}>
          New here? <Link to="/register" style={s.link}>Create an account</Link>
        </p>
      </section>
    </main>
  );
};

const s = {
  page: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    padding: '24px',
    background: '#111827',
    boxSizing: 'border-box',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    padding: '28px',
    background: '#1f2937',
    border: '1px solid #374151',
    borderRadius: '8px',
    boxSizing: 'border-box',
    textAlign: 'left',
  },
  title: { margin: 0, color: '#ffffff', fontSize: '28px', fontWeight: 700 },
  subtitle: { margin: '8px 0 24px', color: '#9ca3af', fontSize: '14px' },
  form: { display: 'grid', gap: '12px' },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #4b5563',
    background: '#111827',
    color: '#ffffff',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  button: {
    padding: '12px',
    border: 'none',
    borderRadius: '8px',
    background: '#4f46e5',
    color: '#ffffff',
    cursor: 'pointer',
    fontWeight: 700,
  },
  error: { margin: '0 0 12px', color: '#fca5a5', fontSize: '13px' },
  footer: { margin: '18px 0 0', color: '#9ca3af', fontSize: '14px', textAlign: 'center' },
  link: { color: '#93c5fd', textDecoration: 'none', fontWeight: 700 },
};

export default Login;
