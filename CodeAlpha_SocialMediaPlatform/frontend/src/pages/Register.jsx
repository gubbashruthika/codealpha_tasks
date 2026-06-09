import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    headline: '',
    company: '',
    location: '',
  });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await registerUser(form);
      login(data);
      navigate('/feed');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed because the backend server is not running. Start the backend, then try again.'
      );
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <span className="badge gold">Join the network</span>
        <h1 style={{ marginTop: 14 }}>Create a profile that looks ready for real professional use.</h1>
        <p>Add your role, school, college, company, and location from day one, then start publishing updates with tags and categories.</p>
      </section>

      <section className="auth-card">
        <h2>Create your account</h2>
        <p className="muted">Your profile becomes the foundation of your network.</p>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit} className="auth-form">
          <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email address" value={form.email} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <input name="headline" placeholder="Headline, e.g. Full Stack Developer" value={form.headline} onChange={handleChange} />
          <input name="company" placeholder="School, college, or company" value={form.company} onChange={handleChange} />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} />
          <button className="primary-button" type="submit">Create account</button>
        </form>
        <p className="muted" style={{ marginTop: 16 }}>
          Already registered? <Link to="/login" style={{ color: 'var(--blue)', fontWeight: 800 }}>Login</Link>
        </p>
      </section>
    </main>
  );
};

export default Register;
