import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API = 'http://localhost:8080';

export default function HomeScreen() {
  const navigate = useNavigate();
  const [salons, setSalons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const username = localStorage.getItem('username') || 'User';

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) { navigate('/login', { replace: true }); return; }

    axios.get(`${API}/salons/all`)
      .then(res => setSalons(res.data))
      .catch(() => setError('Failed to load salons. Make sure the backend is running.'))
      .finally(() => setLoading(false));
  }, [navigate]);

  const filtered = salons.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.address.toLowerCase().includes(search.toLowerCase()) ||
    (s.city || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="container home-main">
        <div className="home-hero">
          <h2 className="home-greeting">Hello, {username} 👋</h2>
          <p className="home-subtitle">Find and book the best salons near you</p>
          <input
            id="salon-search"
            className="input-field search-input"
            type="text"
            placeholder="Search salons by name or city..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {loading && <div className="loading-state">Loading salons...</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && (
          <>
            <h3 className="section-title">
              {search ? `Results for "${search}"` : 'All Salons'}
              <span className="salon-count">{filtered.length}</span>
            </h3>
            {filtered.length === 0 ? (
              <div className="empty-state">No salons found.</div>
            ) : (
              <div className="salon-grid">
                {filtered.map(salon => (
                  <div key={salon.id} className="salon-card">
                    <div className="salon-card-header">
                      <span className="salon-icon">✂️</span>
                      <span className="salon-city-badge">{salon.city || 'Rajam'}</span>
                    </div>
                    <h4 className="salon-name">{salon.name}</h4>
                    <p className="salon-address">📍 {salon.address}</p>
                    <button
                      id={`book-btn-${salon.id}`}
                      className="btn btn-primary btn-block"
                      onClick={() => navigate(`/book-slot/${salon.id}`, { state: { salon } })}
                    >
                      Book Now
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
