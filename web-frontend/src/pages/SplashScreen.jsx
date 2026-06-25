import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const checkLoginStatus = () => {
      try {
        const userToken = localStorage.getItem('userToken');
        setTimeout(() => {
          if (userToken) {
            navigate("/home", { replace: true });
          } else {
            navigate("/register", { replace: true });
          }
        }, 3000); // 3 seconds splash delay
      } catch (error) {
        console.error("Error checking login status:", error);
        navigate("/register", { replace: true }); // fallback
      }
    };

    checkLoginStatus();
  }, [navigate]);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #6D00B6 0%, #8B2EDC 100%)',
      color: '#fff',
      flexDirection: 'column'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', margin: 0 }}>Instabookr</h1>
        <p style={{ marginTop: '0.5rem', fontSize: '1rem', letterSpacing: '2px', textTransform: 'uppercase' }}>tap.book.relax</p>
      </div>
    </div>
  );
}
