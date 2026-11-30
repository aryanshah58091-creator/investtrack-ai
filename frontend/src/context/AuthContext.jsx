import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      authAPI.getProfile()
        .then(res => {
          if (res.data) setUser(res.data);
        })
        .catch(() => {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setUser(null);
      setLoading(false);
    }
  }, []);

  const login = async (emailOrUsername, password) => {
    const cleanId = String(emailOrUsername || '').trim();
    const cleanPass = String(password || '').trim();
    const res = await authAPI.login({
      email: cleanId,
      username: cleanId,
      password: cleanPass
    });
    const access = res.data?.access;
    const refresh = res.data?.refresh;
    if (!access) throw new Error('No authentication token received.');

    localStorage.setItem('access_token', access);
    if (refresh) localStorage.setItem('refresh_token', refresh);

    let profileData = res.data?.user;
    try {
      const profile = await authAPI.getProfile();
      profileData = profile.data;
    } catch {
      if (!profileData) {
        profileData = { email: cleanId, username: cleanId };
      }
    }
    setUser(profileData);
    return profileData;
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
