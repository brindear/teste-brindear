'use client'
import React, { createContext, useContext, useEffect, useState } from 'react';

interface ClientUser {
  id: string;
  name: string;
  email: string;
}

interface AuthContextProps {
  client: ClientUser | null;
  token: string | null;
  loading: boolean;
  login: (data: { token: string; cliente: ClientUser }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextProps>({
  client: null,
  token: null,
  loading: true,
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [client, setClient] = useState<ClientUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ✅ só roda no client
    if (typeof window === 'undefined') return;

    try {
      const savedToken = localStorage.getItem('client_token');
      const savedClient = localStorage.getItem('client_data');

      if (savedToken && savedClient) {
        setToken(savedToken);
        setClient(JSON.parse(savedClient));
      }
    } catch (err) {
      console.error('Erro ao carregar dados do cliente:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = ({ token, cliente }: { token: string; cliente: ClientUser }) => {
    try {
      setClient(cliente);
      setToken(token);
      localStorage.setItem('client_token', token);
      localStorage.setItem('client_data', JSON.stringify(cliente));
    } catch (err) {
      console.error('Erro ao salvar dados do cliente:', err);
    }
  };

  const logout = () => {
    setClient(null);
    setToken(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('client_token');
      localStorage.removeItem('client_data');
    }
  };

  return (
    <AuthContext.Provider value={{ client, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);