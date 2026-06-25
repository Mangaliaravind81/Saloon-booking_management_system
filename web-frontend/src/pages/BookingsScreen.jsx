import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API = 'http://localhost:8080';

export default function BookingsScreen() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const username = localStorage.getItem('username');

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) { navigate('/login', { replace: true }); return; }

    axios.get(`${API}/api/bookings/all`)
      .then(res => {
        const mine = res.data.filter(b => b.username === username);
        setBookings(mine);
      })
      .catch(() => setError('Failed to load bookings.'))
      .finally(() => setLoading(false));
  }, [navigate, username]);

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="container page-main">
        <div className="page-header">
          <h2 className="page-title">My Bookings</h2>
          <p className="page-subtitle">All your upcoming and past appointments</p>
        </div>

        {loading && <div className="loading-state">Loading bookings...</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && bookings.length === 0 && (
          <div className="empty-card">
            <div className="empty-icon">📋</div>
            <h3>No bookings yet</h3>
            <p>Book a salon from the home screen to get started.</p>
            <Link to="/home" className="btn btn-primary" id="go-home-btn">Browse Salons</Link>
          </div>
        )}

        {!loading && bookings.length > 0 && (
          <div className="bookings-list">
            {bookings.map((b, i) => (
              <div key={b.id || i} className="booking-card">
                <div className="booking-card-left">
                  <div className="booking-salon-icon">✂️</div>
                </div>
                <div className="booking-card-body">
                  <h4 className="booking-salon-name">{b.salonName}</h4>
                  <p className="booking-service">
                    <span className="badge">{b.serviceName}</span>
                  </p>
                  <div className="booking-details">
                    <span>🪑 Seat {b.seatNumber}</span>
                    <span>📅 {b.date}</span>
                    <span>🕐 {b.slotTime}</span>
                  </div>
                </div>
                <div className="booking-card-right">
                  <span className="status-badge status-confirmed">Confirmed</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
