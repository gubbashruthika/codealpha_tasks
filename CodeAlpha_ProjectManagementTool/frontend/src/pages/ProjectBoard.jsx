import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { initSocket, getSocket } from '../services/socket';
import { useAuth } from '../context/useAuth';
import { projectAPI, taskAPI, authAPI } from '../services/api';
import KanbanBoard from '../components/KanbanBoard';
import '../styles/ProjectBoard.css';

const SOCKET_URL = 'http://localhost:5002';

const ProjectBoard = () => {
  const { projectId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddMember, setShowAddMember] = useState(false);
  const [selectedMember, setSelectedMember] = useState('');
  const [allUsers, setAllUsers] = useState([]);

  const [socket, setSocket] = useState(null);

  const fetchProjectData = useCallback(async () => {
    try {
      setLoading(true);
      const [projectRes, tasksRes, usersRes] = await Promise.all([
        projectAPI.getProject(projectId),
        taskAPI.getProjectTasks(projectId),
        authAPI.getUsers()
      ]);
      setProject(projectRes.data);
      setTasks(tasksRes.data);
      setAllUsers(usersRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return undefined;
    }

    // initialize shared socket and join project room
    const s = initSocket(user._id);
    setSocket(s);
    s.emit('joinProject', projectId);

    s.on('taskUpdated', (data) => {
      setTasks((prev) => prev.map((task) => task._id === data.taskId ? data.task : task));
    });

    s.on('taskCreated', (data) => {
      setTasks((prev) => [data.task, ...prev]);
    });

    s.on('taskDeleted', (data) => {
      setTasks((prev) => prev.filter((task) => task._id !== data.taskId));
    });

    s.on('taskStatusChanged', (data) => {
      setTasks((prev) => prev.map((task) => (
        task._id === data.taskId ? { ...task, status: data.status } : task
      )));
    });

    s.on('commentAdded', fetchProjectData);

    const timeoutId = setTimeout(fetchProjectData, 0);

    return () => {
      clearTimeout(timeoutId);
      s.emit('leaveProject', projectId);
      // do not disconnect shared socket here to allow notifications elsewhere
      s.off('taskUpdated');
      s.off('taskCreated');
      s.off('taskDeleted');
      s.off('taskStatusChanged');
      s.off('commentAdded');
    };
  }, [projectId, user, navigate, socket, fetchProjectData]);

  const handleAddMember = async () => {
    if (!selectedMember) return;
    try {
      await projectAPI.addMember(projectId, { memberId: selectedMember });
      await fetchProjectData();
      setSelectedMember('');
      setShowAddMember(false);
    } catch (err) {
      console.error('Failed to add member:', err);
    }
  };

  const handleRemoveMember = async (memberId) => {
    try {
      await projectAPI.removeMember(projectId, { memberId });
      setProject((prev) => ({
        ...prev,
        members: prev.members.filter((member) => member._id !== memberId)
      }));
    } catch (err) {
      console.error('Failed to remove member:', err);
    }
  };

  if (loading) {
    return <div className="project-board-loading">Loading project...</div>;
  }

  if (!project) {
    return <div className="project-board-error">Project not found</div>;
  }

  const isOwner = project.owner?._id === user?._id;

  return (
    <div className="project-board-page">
      <div className="project-board-wrap">
        <div className="project-board-header">
          <div className="project-board-info">
            <button className="project-back" onClick={() => navigate('/dashboard')}>
              Back to Dashboard
            </button>
            <h1>{project.name}</h1>
            <p>{project.description}</p>
          </div>
          <div className="project-board-actions">
            {isOwner && (
              <button className="btn-secondary" onClick={() => setShowAddMember(!showAddMember)}>
                + Add Member
              </button>
            )}
          </div>
        </div>

        {showAddMember && isOwner && (
          <div className="project-add-member">
            <select value={selectedMember} onChange={(event) => setSelectedMember(event.target.value)}>
              <option value="">Select a user</option>
              {allUsers
                .filter((userItem) => !project.members.some((member) => member._id === userItem._id))
                .map((userItem) => (
                  <option key={userItem._id} value={userItem._id}>{userItem.name} ({userItem.email})</option>
                ))}
            </select>
            <button className="btn-primary" onClick={handleAddMember}>
              Add member
            </button>
          </div>
        )}

        <div className="project-metadata">
          <div className="project-members-box">
            <h3>Team Members</h3>
            <div className="member-list">
              {project.members.map((member) => (
                <div key={member._id} className="member-pill">
                  {member.name}
                  {isOwner && member._id !== user._id && (
                    <button
                      className="member-remove"
                      onClick={() => handleRemoveMember(member._id)}
                    >
                      x
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="project-stats">
            {['todo', 'in-progress', 'done'].map((status) => (
              <div key={status} className="stat-card">
                <span>{tasks.filter((task) => task.status === status).length}</span>
                <small>{status}</small>
              </div>
            ))}
          </div>
        </div>

        <KanbanBoard
          projectId={projectId}
          tasks={tasks}
          setTasks={setTasks}
          members={project.members}
          socket={socket}
        />
      </div>
    </div>
  );
};

export default ProjectBoard;
