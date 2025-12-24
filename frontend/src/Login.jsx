import React, { useState } from 'react';
import api from './api';

function Login({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      if (mode === 'register') {
        await api.post('/auth/register', { name, email, password });
        setMessage('Registered successfully. You can now log in.');
        setMode('login');
      } else {
        const res = await api.post('/auth/login', { email, password });
        const token = res.data.token;
        if (token) {
          onLogin(token);
        } else {
          setError('No token returned from server');
        }
      }
    } catch (err) {
      const msg = err?.response?.data?.msg || 'Something went wrong';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="flex mb-6 border border-slate-800 rounded-lg overflow-hidden">
        <button
          type="button"
          onClick={() => switchMode('login')}
          className={`flex-1 py-2 text-sm font-medium transition ${
            mode === 'login' ? 'bg-slate-800 text-white' : 'bg-slate-900 text-slate-400'
          }`}
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => switchMode('register')}
          className={`flex-1 py-2 text-sm font-medium transition ${
            mode === 'register' ? 'bg-slate-800 text-white' : 'bg-slate-900 text-slate-400'
          }`}
        >
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'register' && (
          <div className="text-left">
            <label className="block text-sm font-medium text-slate-200 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        )}
        <div className="text-left">
          <label className="block text-sm font-medium text-slate-200 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
        <div className="text-left">
          <label className="block text-sm font-medium text-slate-200 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        {error && <p className="text-sm text-red-400 text-left">{error}</p>}
        {message && <p className="text-sm text-emerald-400 text-left">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-sky-600 hover:bg-sky-500 disabled:bg-sky-800 py-2 text-sm font-medium"
        >
          {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
        </button>
      </form>
    </div>
  );
}

export default Login;


