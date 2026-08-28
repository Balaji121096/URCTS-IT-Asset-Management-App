import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, Moon, Sun, Bell, User as UserIcon, LogOut, ChevronDown, Laptop } from 'lucide-react';
import { UserRole } from '../../types';

export const Header: React.FC = () => {
  const { currentUser, setCurrentUser, users, theme, toggleTheme, navigateTo, companySettings } = useApp();
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const handleRoleSwitch = (role: UserRole) => {
    const targetUser = users.find(u => u.role === role);
    if (targetUser) {
      setCurrentUser(targetUser);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
      <div className="px-4 lg:px-6 h-16 flex items-center justify-between">
        
        {/* Left Branding */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-teal-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Laptop className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-blue-900 via-blue-700 to-teal-600 dark:from-blue-400 dark:to-teal-400 bg-clip-text text-transparent leading-tight">
              {companySettings.name}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              IT Asset & Software Management
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-3">

          {/* Quick RBAC Tester */}
          <div className="hidden md:flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs">
            <span className="text-slate-500 dark:text-slate-400 px-2 font-medium">Switch Role:</span>
            {(['Super Admin', 'Admin', 'Manager', 'HR', 'Viewer'] as UserRole[]).map(role => (
              <button
                key={role}
                onClick={() => handleRoleSwitch(role)}
                className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                  currentUser?.role === role
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-amber-400" />}
          </button>

          {/* User Profile / Access Level Display */}
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center space-x-3 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                alt={currentUser?.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-blue-500/30"
              />
              <div className="text-left hidden sm:block">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {currentUser?.name || 'Guest User'}
                </div>
                <div className="flex items-center space-x-1 text-[11px] text-blue-600 dark:text-blue-400 font-semibold">
                  <Shield className="w-3 h-3" />
                  <span>{currentUser?.role || 'Viewer'}</span>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {/* Dropdown Menu */}
            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Logged in as</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{currentUser?.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{currentUser?.email}</p>
                  <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    Your Access Level: {currentUser?.role}
                  </div>
                </div>

                <button
                  onClick={() => { setShowUserDropdown(false); navigateTo('settings'); }}
                  className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center space-x-2"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>My Profile & Settings</span>
                </button>

                <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>

                <button
                  onClick={() => { setShowUserDropdown(false); navigateTo('login'); }}
                  className="w-full px-4 py-2 text-left text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 flex items-center space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out Session</span>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
