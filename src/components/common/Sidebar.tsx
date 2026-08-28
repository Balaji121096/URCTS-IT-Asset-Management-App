import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, Laptop, AppWindow, Users, Building2,
  ShoppingCart, History, BarChart3, Settings, LogOut, ChevronRight
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, navigateTo, assets, software, employees, vendors, purchases } = useApp();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'hardware', label: 'Hardware', icon: Laptop, badge: assets.length },
    { id: 'software', label: 'Software', icon: AppWindow, badge: software.length },
    { id: 'employee', label: 'Employee', icon: Users, badge: employees.length },
    { id: 'vendor', label: 'Vendor', icon: Building2, badge: vendors.length },
    { id: 'purchase', label: 'Purchase', icon: ShoppingCart, badge: purchases.length },
    { id: 'history', label: 'Asset History', icon: History, badge: null },
    { id: 'reports', label: 'Report & Analytics', icon: BarChart3, badge: null },
    { id: 'settings', label: 'Settings', icon: Settings, badge: null },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-4rem)] flex flex-col justify-between p-4 shadow-xl select-none">
      <div className="space-y-6">
        
        {/* Navigation Menu */}
        <div>
          <p className="px-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">
            Main Menu
          </p>
          <nav className="space-y-1">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-xs transition-all duration-150 group ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-semibold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    {item.badge !== null && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive ? 'bg-blue-700 text-blue-100' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-blue-200" />}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

      </div>

      {/* Logout Action */}
      <div className="pt-4 border-t border-slate-800">
        <button
          onClick={() => navigateTo('login')}
          className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout Session</span>
        </button>
      </div>
    </aside>
  );
};
