import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashScreen from './pages/SplashScreen';
import LoginScreen from './pages/LoginScreen';
import RegistrationScreen from './pages/RegistrationScreen';
import HomeScreen from './pages/HomeScreen';
import BookingsScreen from './pages/BookingsScreen';
import ProfileScreen from './pages/ProfileScreen';
import NotificationsPage from './pages/NotificationsPage';
import SlotBooking from './pages/SlotBooking';
import BookingConfirmationScreen from './pages/BookingConfirmationScreen';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegistrationScreen />} />
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/bookings" element={<BookingsScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/book-slot/:id" element={<SlotBooking />} />
        <Route path="/booking-confirmation" element={<BookingConfirmationScreen />} />
      </Routes>
    </Router>
  );
}

export default App;
