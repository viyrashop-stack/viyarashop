import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useApp } from '../context/AppContext.jsx';

export function GoogleLoginButton({ onSuccess }) {
  const { login, setToast } = useApp();
  const nav = useNavigate();

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const isConfigured = Boolean(clientId && !clientId.includes('your-google-client-id'));

  console.log('[GoogleAuth] VITE_GOOGLE_CLIENT_ID =', clientId);
  console.log('[GoogleAuth] window.location.origin =', window.location.origin);

  if (!isConfigured) {
    return (
      <button className="btn btn-outline-brand w-100" disabled title="Google Sign-In not configured">
        Continue with Google (not configured)
      </button>
    );
  }

  const handleCredentialResponse = async (response) => {
    try {
      const data = await api('/auth/google', {
        method: 'POST',
        body: { credential: response.credential }
      });
      login(data);
      setToast('Welcome back, ' + data.user.name.split(' ')[0] + '!');
      if (onSuccess) onSuccess();
      else nav('/');
    } catch (ex) {
      setToast(ex.message || 'Google sign-in failed');
    }
  };

  const handleError = () => {
    setToast('Google sign-in failed');
  };

  return (
    <GoogleLogin
      clientId={clientId}
      onSuccess={handleCredentialResponse}
      onError={handleError}
      text="continue_with"
      theme="outline"
      size="large"
      width="auto"
      shape="rectangular"
      logoAlignment="center"
    />
  );
}

export default GoogleLoginButton;
