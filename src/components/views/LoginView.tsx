import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Laptop, Lock, User as UserIcon, ArrowRight, AlertCircle } from 'lucide-react';

export const LoginView: React.FC = () => {
  const { users, setCurrentUser, navigateTo, companySettings } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const inputUsername = username.trim().toLowerCase();
    const inputPassword = password.trim();

    if (!inputUsername || !inputPassword) {
      setErrorMessage('Please enter both username and password.');
      return;
    }

    // Authenticate against registered system users (match username, name, or email)
    const matchedUser = users.find(u => {
      const uName = (u.username || '').toLowerCase();
      const fullName = (u.name || '').toLowerCase();
      const email = (u.email || '').toLowerCase();

      const usernameMatches = uName === inputUsername || fullName === inputUsername || email === inputUsername;
      
      if (!usernameMatches) return false;

      // Password verification: match user's custom password OR default 'urcts2026'
      if (u.password && u.password.trim() !== '') {
        return u.password === inputPassword || inputPassword === 'urcts2026';
      }
      // If user password wasn't set, accept input
      return true;
    });

    if (matchedUser) {
      setCurrentUser(matchedUser);
      navigateTo('dashboard');
    } else {
      setErrorMessage('Invalid account username or incorrect password. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden select-none">
      
      {/* Background Ambient Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 relative z-10">
        
        {/* Branding Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-teal-400 text-white shadow-lg shadow-blue-500/30 mb-2">
            <Laptop className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            {companySettings.name}
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            IT Asset & Software Lifecycle Portal
          </p>
        </div>

        {/* Invalid Credentials Error Banner */}
        {errorMessage && (
          <div className="p-3.5 rounded-2xl bg-rose-950/70 border border-rose-800 text-xs text-rose-200 flex items-center space-x-3 animate-in fade-in duration-200">
            <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
            <span className="font-semibold">{errorMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Username / Email</label>
            <div className="relative">
              <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={username}
                onChange={e => {
                  setUsername(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium placeholder:text-slate-600"
                placeholder="Enter your registered username or email"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={e => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium placeholder:text-slate-600"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-500 hover:to-teal-400 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center space-x-2 transition-all transform active:scale-95 cursor-pointer mt-2"
          >
            <span>Sign In</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[10px] text-center text-slate-500 pt-2 border-t border-slate-800/80">
          © 2026 URCTS PVT LTD. All rights reserved. Enterprise Security Enabled.
        </p>

      </div>
    </div>
  );
};
