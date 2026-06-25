import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API = 'http://localhost:8080';

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) { navigate('/login', { replace: true }); return; }

    axios.get(`${API}/api/notifications/all`)
      .then(res => setNotifications(res.data))
      .catch(() => setError('Failed to load notifications.'))
      .finally(() => setLoading(false));
  }, [navigate]);

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="container page-main">
        <div className="page-header">
          <h2 className="page-title">Notifications</h2>
          <p className="page-subtitle">Stay updated with your booking alerts</p>
        </div>

        {loading && <div className="loading-state">Loading notifications...</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && notifications.length === 0 && (
          <div className="empty-card">
            <div className="empty-icon">🔔</div>
            <h3>No notifications</h3>
            <p>You're all caught up! New alerts will appear here.</p>
          </div>
        )}

        {!loading && notifications.length > 0 && (
          <div className="notifications-list">
            {notifications.map((n, i) => (
              <div key={n.id || i} className="notification-item">
                <div className="notification-icon">🔔</div>
                <div className="notification-body">
                  <p className="notification-message">{n.message}</p>
                  <span className="notification-time">{formatDate(n.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
