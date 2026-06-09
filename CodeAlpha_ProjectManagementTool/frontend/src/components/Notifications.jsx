import { useNavigate } from 'react-router-dom';

const Notifications = ({ notifications, onClose, onRefresh, onMarkRead, onMarkAllRead }) => {
  const navigate = useNavigate();
  const unread = notifications.filter(n => !n.read).length;

  const handleClick = (n) => {
    // mark as read first
    if (!n.read) onMarkRead(n._id);
    // navigate if link is present
    if (n.link) {
      // close panel then navigate
      onClose();
      navigate(n.link);
    }
  };

  return (
    <div className="notifications-panel">
      <div className="notifications-header">
        <span>Notifications</span>
        <div>
          <button type="button" className="notifications-action" onClick={onRefresh}>
            Refresh
          </button>
          <button type="button" className="notifications-action" onClick={onMarkAllRead}>
            Mark all read
          </button>
          <button type="button" className="notifications-action" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
      {notifications.length === 0 ? (
        <div className="notifications-empty">No notifications</div>
      ) : (
        notifications.map((n) => (
          <button
            type="button"
            key={n._id}
            className={`notification-item ${n.read ? 'read' : ''}`}
            onClick={() => handleClick(n)}
          >
            <p>{n.message}</p>
            <small>{new Date(n.createdAt).toLocaleString()}</small>
          </button>
        ))
      )}
      {unread > 0 && <div className="notifications-unread">{unread} unread</div>}
    </div>
  );
};

export default Notifications;
