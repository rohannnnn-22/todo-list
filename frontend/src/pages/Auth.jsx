import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { authService } from '../api/api';

const initialForm = { name: '', email: '', password: '' };

function AuthPage({ onAuthSuccess }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isRegister = useMemo(() => location.pathname.includes('register'), [location.pathname]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const action = isRegister ? authService.register : authService.login;
      const payload = isRegister ? form : { email: form.email, password: form.password };
      const data = await action(payload);
      authService.storeUser(data.user, data.token);
      onAuthSuccess(data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <h2>{isRegister ? 'Register' : 'Login'}</h2>
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
          )}
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input name="password" type="password" value={form.password} onChange={handleChange} required />
          </label>
          {error && <div className="alert">{error}</div>}
          <button className="button" type="submit" disabled={loading}>
            {loading ? 'Submitting…' : isRegister ? 'Create Account' : 'Login'}
          </button>
        </form>
        <div className="auth-switch">
          {isRegister ? (
            <p>
              Already have an account?{' '}
              <button type="button" className="link-button" onClick={() => navigate('/login')}>
                Login
              </button>
            </p>
          ) : (
            <p>
              Need an account?{' '}
              <button type="button" className="link-button" onClick={() => navigate('/register')}>
                Register
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
