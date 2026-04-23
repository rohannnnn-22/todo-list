import { Route, Routes, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AuthPage from './pages/Auth';
import Dashboard from './pages/Dashboard';
import { authService } from './api/api';
import './index.css';

function App() {
  const [user, setUser] = useState(() => authService.getUser());
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const publicPaths = ['/login', '/register'];
    if (!user && !publicPaths.includes(location.pathname)) {
      navigate('/login');
    }
  }, [user, location.pathname, navigate]);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    navigate('/login');
  };

  const handleLogin = (userData) => {
    setUser(userData);
    navigate('/');
  };

  return (
    <div className="app-shell">
      {user && (
        <header className="app-header">
          <div>
            <strong>Welcome,</strong> {user.name}
          </div>
          <button className="button button-secondary" onClick={handleLogout}>
            Logout
          </button>
        </header>
      )}

      <Routes>
        <Route path="/login" element={<AuthPage onAuthSuccess={handleLogin} />} />
        <Route path="/register" element={<AuthPage onAuthSuccess={handleLogin} />} />
        <Route
          path="/"
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" replace />}
        />
        <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
      </Routes>
    </div>
  );
}

export default App;
