import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Banner from '../components/Banner.jsx';

export default function AuthPage({ mode }) {
  const isSignup = mode === 'signup';
  const { user, login, signup, notice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await (isSignup ? signup(form) : login({ email: form.email, password: form.password }));
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth">
      <section className="auth-side" aria-hidden="true">
        <h1>Taskboard</h1>
        <p>Every deadline in one place, saved to your own account.</p>
      </section>
      <section className="auth-panel">
        <form onSubmit={submit} noValidate={false}>
          <h2>{isSignup ? 'Create your account' : 'Sign in'}</h2>
          <Banner kind="info">{!error && notice}</Banner>
          <Banner onClose={() => setError('')}>{error}</Banner>
          {isSignup && (
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" value={form.name} onChange={set('name')} required minLength={2} autoComplete="name" />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={form.password} onChange={set('password')} required minLength={6} autoComplete={isSignup ? 'new-password' : 'current-password'} />
            {isSignup && <small>At least 6 characters.</small>}
          </div>
          <button className="btn primary wide" disabled={busy}>{busy ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'}</button>
          <p className="switch">
            {isSignup ? 'Already registered? ' : 'New here? '}
            <a href={isSignup ? '/login' : '/signup'} onClick={(e) => { e.preventDefault(); navigate(isSignup ? '/login' : '/signup'); }}>
              {isSignup ? 'Sign in' : 'Create an account'}
            </a>
          </p>
        </form>
      </section>
    </main>
  );
}
