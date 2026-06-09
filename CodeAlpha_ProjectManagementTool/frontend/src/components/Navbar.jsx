import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { notificationAPI } from '../services/api';
import { initSocket, getSocket } from '../services/socket';
import Notifications from './Notifications';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = useCallback(async () => {
    try {
      const response = await notificationAPI.getNotifications();
      setNotifications(response.data);
      setUnreadCount(response.data.filter((notification) => !notification.read).length);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  }, []);

  useEffect(() => {
    if (!user) return undefined;
    const timeoutId = setTimeout(fetchNotifications, 0);
    const interval = setInterval(fetchNotifications, 5000);
    // initialize shared socket for real-time notifications
    const s = initSocket(user._id);
    const handleNotification = (data) => {
      // prepend incoming notification to list and update unread count
      setNotifications((prev) => [data, ...prev]);
      setUnreadCount((prev) => prev + 1);
    };
    s.on('notification', handleNotification);
    return () => {
      clearTimeout(timeoutId);
      clearInterval(interval);
      const s = getSocket();
      if (s) s.off('notification');
    };
  }, [user, fetchNotifications]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationAPI.markAllAsRead();
      await fetchNotifications();
    } catch (error) {
      console.error('Failed to mark notifications read:', error);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await notificationAPI.markAsRead(id);
      await fetchNotifications();
    } catch (error) {
      console.error('Failed to mark notification read:', error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          ProjectMgmt
        </Link>
        {user && (
          <div className="navbar-right">
            <div className="notifications-wrapper">
              <button
                className="notification-btn"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                Notifications
                {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
              </button>
              {showNotifications && (
                <Notifications
                  notifications={notifications}
                  onClose={() => setShowNotifications(false)}
                  onRefresh={fetchNotifications}
                  onMarkRead={handleMarkRead}
                  onMarkAllRead={handleMarkAllRead}
                />
              )}
            </div>
            <span className="user-name">{user.name}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
