import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, setToken, getToken, setUnauthorizedHandler } from '../api/client.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(Boolean(getToken()));
  const [notice, setNotice] = useState('');

  const logout = useCallback((message = '') => {
    setToken(null);
    setUser(null);
    setNotice(message);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler((msg) => logout(msg || 'Session expired, please sign in again'));
  }, [logout]);

  // Restore the session on page load
  useEffect(() => {
    if (!getToken()) return;
    api.me()
      .then((r) => setUser(r.user))
      .catch(() => setToken(null))
      .finally(() => setChecking(false));
  }, []);

  const authenticate = async (mode, form) => {
    const data = await api[mode](form);
    setToken(data.token);
    setUser(data.user);
    setNotice('');
  };

  return (
    <AuthContext.Provider value={{ user, checking, notice, login: (f) => authenticate('login', f), signup: (f) => authenticate('signup', f), logout }}>
      {children}
    </AuthContext.Provider>
  );
}
