import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function AuthPage() {
  const { user, login, signup } = useAuth();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) return <Navigate to="/" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'login') await login(email, password);
      else await signup(email, password);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-screen">
      <form className="card" onSubmit={submit}>
        <h1>{mode === 'login' ? 'Login' : 'Sign up'}</h1>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        {error && <p className="error">{error}</p>}
        <button type="submit">{mode === 'login' ? 'Login' : 'Create account'}</button>
        <button type="button" className="secondary" onClick={() => setMode((m) => (m === 'login' ? 'signup' : 'login'))}>
          {mode === 'login' ? 'Need an account?' : 'Already have an account?'}
        </button>
      </form>
    </div>
  );
}
