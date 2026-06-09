import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { projectAPI } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import '../styles/Dashboard.css';

const COLORS = ['#2563eb', '#7c3aed', '#db2777', '#dc2626', '#ea580c', '#16a34a', '#0891b2'];

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', color: '#2563eb' });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      const response = await projectAPI.getProjects();
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const timeoutId = setTimeout(fetchProjects, 0);
    return () => clearTimeout(timeoutId);
  }, [user, navigate, fetchProjects]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    try {
      const response = await projectAPI.createProject({
        name: form.name,
        description: form.description,
        color: form.color
      });
      setProjects([response.data, ...projects]);
      setShowForm(false);
      setForm({ name: '', description: '', color: '#2563eb' });
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await projectAPI.deleteProject(id);
      setProjects(projects.filter((project) => project._id !== id));
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  return (
    <div className="dashboard">
      <main className="dashboard-container">
        <div className="dashboard-top">
          <div>
            <h1 className="dashboard-title">Project Boards</h1>
            <p className="dashboard-subtitle">Welcome back, {user?.name}.</p>
          </div>
          <button className="btn-create" onClick={() => setShowForm(!showForm)}>
            + New Project
          </button>
        </div>

        {showForm && (
          <div className="form-box">
            <h3>Create Project</h3>
            <form onSubmit={handleCreate}>
              <input
                type="text"
                placeholder="Project name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows="3"
              />
              <div className="color-row">
                <span>Color</span>
                {COLORS.map((color) => (
                  <button
                    type="button"
                    key={color}
                    onClick={() => setForm({ ...form, color })}
                    className={`color-dot ${form.color === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    aria-label={`Use color ${color}`}
                  />
                ))}
              </div>
              <div className="form-buttons">
                <button type="button" className="btn-cancel" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  Create Project
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="loading">Loading projects...</div>
        ) : projects.length === 0 ? (
          <div className="empty-state">
            <strong>No projects yet</strong>
            <p>Create your first group project to start planning work.</p>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onDelete={handleDelete}
                isOwner={project.owner?._id === user?._id}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
