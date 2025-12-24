import React, { useEffect, useState } from 'react';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';
import './index.css';

function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('token');
    if (stored) setToken(stored);
  }, []);

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Simple CRM</h1>
            <p className="text-sm text-slate-400">
              Track your leads from first contact to closed won or lost.
            </p>
          </div>
          {token && (
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm px-3 py-1.5 rounded-md border border-slate-700 hover:bg-slate-800 transition"
            >
              Logout
            </button>
          )}
        </header>

        <main className="bg-slate-900/60 border border-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 backdrop-blur">
          {!token ? <Login onLogin={handleLogin} /> : <Dashboard />}
        </main>
      </div>
    </div>
  );
}

export default App;


