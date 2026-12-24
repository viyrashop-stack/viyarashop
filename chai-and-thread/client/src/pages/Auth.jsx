import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useApp } from '../context/AppContext.jsx';
import { GoogleLoginButton } from '../components/GoogleLogin.jsx';

export default function Auth({ mode }) {
  const reg = mode === 'register';
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, setToast } = useApp();
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (reg) {
      if (f.name.trim().length < 2) return setErr('Please tell us your name.');
      if (f.password.length < 6) return setErr('Password needs at least 6 characters.');
      if (f.password !== f.confirm) return setErr('The two passwords don’t match.');
    }
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('That email doesn’t look right.');
    setLoading(true);
    try {
      const data = await api(reg ? '/auth/register' : '/auth/login', { method: 'POST', body: f });
      login(data); setToast('Welcome, ' + data.user.name.split(' ')[0] + '!'); nav('/');
    } catch (ex) { setErr(ex.message); }
    finally { setLoading(false); }
  };

  const handleGoogle = () => {
    nav('/login');
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded-4 border mx-auto" style={{ maxWidth: 420 }}>
      <h2 className="mb-3">{reg ? 'Create your account' : 'Welcome back'}</h2>

      <div className="google-divider mb-3">
        <span>Or continue with</span>
      </div>
      <GoogleLoginButton onSuccess={() => { setToast('Signed in with Google!'); nav('/'); }} />
      {reg ? null : <p className="text-center small text-muted mt-2">New here? <Link to="/register">Create an account</Link></p>}

      {reg && !loading && (
        <>
          <div className="or-divider my-3"><span>OR</span></div>
          <label className="form-label">Your name</label>
          <input className="form-control mb-2" value={f.name} onChange={set('name')} disabled={loading} />
          <label className="form-label">Email</label>
          <input className="form-control mb-2" type="email" value={f.email} onChange={set('email')} disabled={loading} />
          <label className="form-label">Password</label>
          <input className="form-control mb-2" type="password" value={f.password} onChange={set('password')} disabled={loading} />
          <label className="form-label">Confirm password</label>
          <input className="form-control mb-2" type="password" value={f.confirm} onChange={set('confirm')} disabled={loading} />
        </>
      )}
      {!reg && !loading && (
        <>
          <div className="or-divider my-3"><span>OR</span></div>
          <label className="form-label">Email</label>
          <input className="form-control mb-2" type="email" value={f.email} onChange={set('email')} disabled={loading} />
          <label className="form-label">Password</label>
          <input className="form-control mb-2" type="password" value={f.password} onChange={set('password')} disabled={loading} />
        </>
      )}

      {err && <div className="alert alert-danger mt-3">{err}</div>}
      <button className="btn btn-brand w-100 mb-3" type="submit" disabled={loading}>
        {loading ? 'Processing...' : reg ? 'Create account' : 'Log in'}
      </button>
      <p className="text-center small mb-0">
        {reg ? <>Already have an account? <Link to="/login">Log in</Link></> : <>New here? <Link to="/register">Create an account</Link></>}
      </p>
    </form>
  );
}
