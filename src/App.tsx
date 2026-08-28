import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { LoginView } from './components/views/LoginView';
import { DashboardView } from './components/views/DashboardView';
import { HardwareView } from './components/views/HardwareView';
import { SoftwareView } from './components/views/SoftwareView';
import { EmployeeView } from './components/views/EmployeeView';
import { VendorView } from './components/views/VendorView';
import { PurchaseView } from './components/views/PurchaseView';
import { AssetHistoryView } from './components/views/AssetHistoryView';
import { ReportsView } from './components/views/ReportsView';
import { SettingsView } from './components/views/SettingsView';

const MainLayout: React.FC = () => {
  const { activeTab } = useApp();

  if (activeTab === 'login') {
    return <LoginView />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'hardware':
        return <HardwareView />;
      case 'software':
        return <SoftwareView />;
      case 'employee':
        return <EmployeeView />;
      case 'vendor':
        return <VendorView />;
      case 'purchase':
        return <PurchaseView />;
      case 'history':
        return <AssetHistoryView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors flex flex-col font-sans">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
