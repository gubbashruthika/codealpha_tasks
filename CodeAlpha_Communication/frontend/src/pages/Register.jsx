import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';
import { useAuth } from '../context/auth-context';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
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
      const { data } = await registerUser(form);
      login(data);
      navigate('/lobby');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={s.page}>
      <section style={s.card}>
        <h1 style={s.title}>Create Account</h1>
        <p style={s.subtitle}>Start a room and invite your team.</p>

        {error && <p style={s.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={s.form}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            style={s.input}
            required
          />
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
            minLength={6}
            required
          />
          <button type="submit" style={s.button} disabled={loading}>
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>

        <p style={s.footer}>
          Already have an account? <Link to="/login" style={s.link}>Login</Link>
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

export default Register;
