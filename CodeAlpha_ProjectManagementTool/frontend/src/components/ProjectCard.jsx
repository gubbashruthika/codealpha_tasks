import { useNavigate } from 'react-router-dom';
import '../styles/ProjectCard.css';

export default function ProjectCard({ project, onDelete, isOwner }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/project/${project._id}`);
  };

  return (
    <div
      className="project-card"
      onClick={handleClick}
      style={{ borderTopColor: project.color || '#2563eb' }}
    >
      <div className="project-card-header">
        <h3>{project.name}</h3>
        {isOwner && (
          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(project._id);
            }}
          >
            X
          </button>
        )}
      </div>
      <p className="project-description">
        {project.description || 'No description'}
      </p>
      <div className="project-card-footer">
        <div className="members-count">
          {project.members?.length || 0} member{project.members?.length !== 1 ? 's' : ''}
        </div>
        <div className="tasks-count">
          {project.tasks?.length || 0} task{project.tasks?.length !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
}
