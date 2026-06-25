import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API = 'http://localhost:8080';

const SERVICES = [
  { name: 'Haircut',     duration: '30 min', price: '₹150' },
  { name: 'Hair Color',  duration: '90 min', price: '₹500' },
  { name: 'Shave & Trim',duration: '20 min', price: '₹100' },
  { name: 'Facial',      duration: '60 min', price: '₹350' },
  { name: 'Hair Spa',    duration: '45 min', price: '₹400' },
];

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM',
  '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
  '04:30 PM', '05:00 PM', '05:30 PM',
];

export default function SlotBooking() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { id }    = useParams();

  const salon = location.state?.salon || { id, name: 'Salon', address: '' };

  const [form, setForm] = useState({ service: '', seat: '', date: '', slot: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const username = localStorage.getItem('username');

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) navigate('/login', { replace: true });
  }, [navigate]);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.service || !form.seat || !form.date || !form.slot) {
      setError('Please fill in all fields.'); return;
    }
    setLoading(true);
    try {
      const userRes = await axios.get(`${API}/api/user/user-by-username/${username}`);
      const email   = userRes.data.email;

      const payload = {
        username,
        email,
        salonName:   salon.name,
        serviceName: form.service,
        seatNumber:  form.seat,
        date:        form.date,
        slotTime:    form.slot,
      };

      const bookRes = await axios.post(`${API}/api/bookings/add`, payload);

      // Create a notification
      await axios.post(`${API}/api/notifications/add`, {
        message: `Booking confirmed at ${salon.name} for ${form.service} on ${form.date} at ${form.slot}.`,
      }).catch(() => {});

      navigate('/booking-confirmation', { state: { booking: bookRes.data, salon } });
    } catch (err) {
      setError(err.response?.data || 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="container page-main">
        <div className="page-header">
          <Link to="/home" className="back-link">← Back to Salons</Link>
          <h2 className="page-title">Book a Slot</h2>
          <p className="page-subtitle">at <strong>{salon.name}</strong> · {salon.address}</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="booking-form-card card">
          <form onSubmit={handleSubmit} className="booking-form">

            {/* Service Selection */}
            <div className="input-group">
              <label className="input-label">Select Service</label>
              <div className="service-grid">
                {SERVICES.map(svc => (
                  <button
                    type="button"
                    key={svc.name}
                    id={`service-${svc.name.replace(/\s+/g, '-').toLowerCase()}`}
                    className={`service-option ${form.service === svc.name ? 'selected' : ''}`}
                    onClick={() => setForm({ ...form, service: svc.name })}
                  >
                    <span className="service-name">{svc.name}</span>
                    <span className="service-meta">{svc.duration} · {svc.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Date */}
            <div className="input-group">
              <label className="input-label" htmlFor="booking-date">Select Date</label>
              <input
                id="booking-date"
                className="input-field"
                type="date"
                min={today}
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>

            {/* Time Slot */}
            <div className="input-group">
              <label className="input-label">Select Time Slot</label>
              <div className="slot-grid">
                {TIME_SLOTS.map(slot => (
                  <button
                    type="button"
                    key={slot}
                    id={`slot-${slot.replace(/[\s:]/g, '-')}`}
                    className={`slot-option ${form.slot === slot ? 'selected' : ''}`}
                    onClick={() => setForm({ ...form, slot })}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Seat Number */}
            <div className="input-group">
              <label className="input-label" htmlFor="seat-number">Seat Number</label>
              <input
                id="seat-number"
                className="input-field"
                type="number"
                min="1"
                max="10"
                placeholder="Enter seat number (1-10)"
                value={form.seat}
                onChange={e => setForm({ ...form, seat: e.target.value })}
                required
              />
            </div>

            <button
              id="confirm-booking-btn"
              className="btn btn-primary btn-block"
              type="submit"
              disabled={loading}
            >
              {loading ? <span className="spinner" /> : 'Confirm Booking'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
