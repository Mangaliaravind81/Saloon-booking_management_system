import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function BookingConfirmationScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking, salon } = location.state || {};

  if (!booking) {
    return (
      <div className="page-wrapper" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div className="empty-card">
          <div className="empty-icon">⚠️</div>
          <h3>No booking data found</h3>
          <Link to="/home" className="btn btn-primary" id="go-home-fallback">Go to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper confirmation-page">
      <div className="container confirmation-container">
        <div className="confirmation-card card">
          {/* Success animation */}
          <div className="confirmation-icon-wrap">
            <div className="confirmation-checkmark">✓</div>
          </div>

          <h1 className="confirmation-title">Booking Confirmed!</h1>
          <p className="confirmation-subtitle">
            Your appointment has been successfully booked.
          </p>

          <div className="confirmation-details">
            <div className="detail-row">
              <span className="detail-label">Salon</span>
              <span className="detail-value">{booking.salonName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Service</span>
              <span className="detail-value">{booking.serviceName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Date</span>
              <span className="detail-value">{booking.date}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Time</span>
              <span className="detail-value">{booking.slotTime}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Seat</span>
              <span className="detail-value">#{booking.seatNumber}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Booked by</span>
              <span className="detail-value">{booking.username}</span>
            </div>
          </div>

          <div className="confirmation-actions">
            <button
              id="view-bookings-btn"
              className="btn btn-primary"
              onClick={() => navigate('/bookings')}
            >
              View My Bookings
            </button>
            <button
              id="book-another-btn"
              className="btn btn-secondary"
              onClick={() => navigate('/home')}
            >
              Book Another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
