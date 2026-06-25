import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API = 'http://localhost:8080';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirm: '' });
  const [pwMsg, setPwMsg] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwLoading, setPwLoading] = useState(false);
  const username = localStorage.getItem('username');

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) { navigate('/login', { replace: true }); return; }

    axios.get(`${API}/api/user/user-by-username/${username}`)
      .then(res => setUser(res.data))
      .catch(() => setError('Failed to load profile.'))
      .finally(() => setLoading(false));
  }, [navigate, username]);

  const handlePwChange = (e) => setPwForm({ ...pwForm, [e.target.name]: e.target.value });

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwMsg(''); setPwError('');
    if (pwForm.newPassword !== pwForm.confirm) {
      setPwError('Passwords do not match'); return;
    }
    setPwLoading(true);
    try {
      await axios.post(`${API}/api/user/change-password`, {
        username,
        oldPassword: pwForm.oldPassword,
        newPassword: pwForm.newPassword,
      });
      setPwMsg('Password changed successfully!');
      setPwForm({ oldPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      setPwError(err.response?.data || 'Failed to change password.');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="container page-main">
        <div className="page-header">
          <h2 className="page-title">My Profile</h2>
          <p className="page-subtitle">Manage your account details</p>
        </div>

        {loading && <div className="loading-state">Loading profile...</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {user && (
          <div className="profile-layout">
            <div className="profile-card card">
              <div className="profile-avatar">
                {user.username?.charAt(0).toUpperCase()}
              </div>
              <h3 className="profile-name">{user.username}</h3>
              <p className="profile-email">{user.email}</p>
              <div className="profile-info">
                <div className="profile-info-row">
                  <span className="profile-info-label">Username</span>
                  <span className="profile-info-value">{user.username}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label">Email</span>
                  <span className="profile-info-value">{user.email}</span>
                </div>
              </div>
            </div>

            <div className="card change-password-card">
              <h3 className="card-section-title">Change Password</h3>
              {pwMsg && <div className="alert alert-success">{pwMsg}</div>}
              {pwError && <div className="alert alert-error">{pwError}</div>}
              <form onSubmit={handleChangePassword}>
                <div className="input-group">
                  <label className="input-label" htmlFor="old-password">Current Password</label>
                  <input id="old-password" className="input-field" type="password"
                    name="oldPassword" placeholder="Enter current password"
                    value={pwForm.oldPassword} onChange={handlePwChange} required />
                </div>
                <div className="input-group">
                  <label className="input-label" htmlFor="new-password">New Password</label>
                  <input id="new-password" className="input-field" type="password"
                    name="newPassword" placeholder="Enter new password"
                    value={pwForm.newPassword} onChange={handlePwChange} required />
                </div>
                <div className="input-group">
                  <label className="input-label" htmlFor="confirm-password">Confirm New Password</label>
                  <input id="confirm-password" className="input-field" type="password"
                    name="confirm" placeholder="Repeat new password"
                    value={pwForm.confirm} onChange={handlePwChange} required />
                </div>
                <button id="change-pw-btn" className="btn btn-primary btn-block" type="submit" disabled={pwLoading}>
                  {pwLoading ? <span className="spinner" /> : 'Update Password'}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
