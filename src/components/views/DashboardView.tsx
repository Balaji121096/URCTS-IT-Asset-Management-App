import React from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../common/StatCard';
import {
  Laptop, AppWindow, Users, AlertTriangle, Clock, Activity,
  CheckCircle2, DollarSign, PlusCircle, UserCheck, ChevronRight
} from 'lucide-react';
import { getDaysRemaining, formatCurrency } from '../../utils/helpers';
import { Badge } from '../common/Badge';

export const DashboardView: React.FC = () => {
  const { assets, software, employees, activityLogs, purchases, navigateTo } = useApp();

  // Metric Computations
  const totalAssetsCount = assets.length;
  const inStockAssets = assets.filter(a => a.status === 'In Stock').length;
  const assignedAssets = assets.filter(a => a.status === 'Assigned').length;
  const repairAssets = assets.filter(a => a.status === 'Repair').length;
  const scrapAssets = assets.filter(a => a.status === 'Scrap').length;

  const totalSoftwareCount = software.length;
  const activeSoftware = software.filter(s => s.status === 'Active').length;
  const expiringSoftware = software.filter(s => {
    const days = getDaysRemaining(s.expiryDate);
    return days > 0 && days <= 45;
  }).length;
  const criticalSoftware = software.filter(s => {
    const days = getDaysRemaining(s.expiryDate);
    return days > 0 && days <= 15;
  }).length;
  const expiredSoftware = software.filter(s => getDaysRemaining(s.expiryDate) <= 0).length;

  const totalEmployeesCount = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'Active').length;

  const totalPurchaseExpense = purchases.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-700 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[11px] font-bold uppercase tracking-wider">
            URCTS PVT LTD • Live System Command Center
          </span>
          <h2 className="text-2xl font-black">IT Asset & Software Lifecycle Overview</h2>
          <p className="text-xs text-blue-100 max-w-2xl">
            Real-time track of hardware inventory, software license expiration thresholds, employee allocations, vendor purchase orders, and audit trail logs.
          </p>
        </div>
      </div>

      {/* Primary KPI Clickable Widgets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Widget 1: Total Assets */}
        <StatCard
          title="Total Assets Inventory"
          value={totalAssetsCount}
          subtitle={`${inStockAssets} In Stock • ${assignedAssets} Assigned • ${repairAssets} Repair`}
          icon={Laptop}
          color="blue"
          onClick={() => navigateTo('hardware')}
          clickableHint="→ View Hardware List"
        />

        {/* Widget 2: Software Licenses */}
        <StatCard
          title="Software Licenses"
          value={totalSoftwareCount}
          subtitle={`${activeSoftware} Active • ${expiringSoftware} Expiring Soon`}
          icon={AppWindow}
          color="teal"
          onClick={() => navigateTo('software', { type: 'status', value: 'All' })}
          clickableHint="→ View Software List"
        />

        {/* Widget 3: Employees */}
        <StatCard
          title="Employee Directory"
          value={totalEmployeesCount}
          subtitle={`${activeEmployees} Active Employees Onboarded`}
          icon={Users}
          color="purple"
          onClick={() => navigateTo('employee')}
          clickableHint="→ View Employees"
        />

        {/* Widget 4: License Expiry Alerts */}
        <StatCard
          title="Expiry Warnings (<45 days)"
          value={expiringSoftware + expiredSoftware}
          subtitle={`${criticalSoftware} Critical (<15d) • ${expiredSoftware} Expired`}
          icon={AlertTriangle}
          color={criticalSoftware > 0 || expiredSoftware > 0 ? 'rose' : 'amber'}
          onClick={() => navigateTo('software', { type: 'status', value: 'Expiring' })}
          clickableHint="→ View Expiring Licenses"
        />

      </div>

      {/* Secondary Status Filter Buttons Grid (Clickable) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Quick Filter Navigation (Click any metric to inspect filtered list)
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          
          <button
            onClick={() => navigateTo('hardware', { type: 'status', value: 'In Stock' })}
            className="p-3 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 rounded-xl border border-emerald-200 dark:border-emerald-800 text-left transition-all group"
          >
            <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">In Stock Assets</p>
            <p className="text-xl font-bold text-emerald-950 dark:text-emerald-100">{inStockAssets}</p>
          </button>

          <button
            onClick={() => navigateTo('hardware', { type: 'status', value: 'Repair' })}
            className="p-3 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 rounded-xl border border-amber-200 dark:border-amber-800 text-left transition-all group"
          >
            <p className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">Assets in Repair</p>
            <p className="text-xl font-bold text-amber-950 dark:text-amber-100">{repairAssets}</p>
          </button>

          <button
            onClick={() => navigateTo('software', { type: 'status', value: 'Critical' })}
            className="p-3 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 rounded-xl border border-rose-200 dark:border-rose-800 text-left transition-all group"
          >
            <p className="text-[11px] text-rose-700 dark:text-rose-400 font-semibold">Critical Expiry (&lt;15d)</p>
            <p className="text-xl font-bold text-rose-950 dark:text-rose-100">{criticalSoftware}</p>
          </button>

          <button
            onClick={() => navigateTo('software', { type: 'status', value: 'Expired' })}
            className="p-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl border border-slate-300 dark:border-slate-700 text-left transition-all group"
          >
            <p className="text-[11px] text-slate-700 dark:text-slate-300 font-semibold">Expired Licenses</p>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-100">{expiredSoftware}</p>
          </button>

          <button
            onClick={() => navigateTo('purchase')}
            className="p-3 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 rounded-xl border border-blue-200 dark:border-blue-800 text-left transition-all group"
          >
            <p className="text-[11px] text-blue-700 dark:text-blue-400 font-semibold">Total Purchases</p>
            <p className="text-xl font-bold text-blue-950 dark:text-blue-100">{purchases.length}</p>
          </button>

          <button
            onClick={() => navigateTo('purchase')}
            className="p-3 bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 rounded-xl border border-teal-200 dark:border-teal-800 text-left transition-all group"
          >
            <p className="text-[11px] text-teal-700 dark:text-teal-400 font-semibold">Total Procured Value</p>
            <p className="text-sm font-bold text-teal-950 dark:text-teal-100 truncate">{formatCurrency(totalPurchaseExpense)}</p>
          </button>

        </div>
      </div>

      {/* Two Column Layout: Software Expiry Alerts & Recent Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Column 1: Software Expiry Alerts List */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-amber-500" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Software Expiry Watchlist</h3>
            </div>
            <button
              onClick={() => navigateTo('software', { type: 'status', value: 'Expiring' })}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
            >
              <span>View All Software</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {software.map(sw => {
              const days = getDaysRemaining(sw.expiryDate);
              return (
                <div
                  key={sw.id}
                  onClick={() => navigateTo('software', { type: 'status', value: 'All' })}
                  className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-all flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{sw.name}</p>
                    <p className="text-[11px] text-slate-500">{sw.publisher} • {sw.quantity} Seats Purchased</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      days < 0 ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                      days <= 15 ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                      days <= 45 ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}>
                      {days < 0 ? `Expired (${Math.abs(days)}d ago)` : `${days} Days Remaining`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2: Recent Audit Activity Trail */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-blue-500" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Latest Activity History</h3>
            </div>
            <button
              onClick={() => navigateTo('history')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
            >
              <span>Full Audit Logs</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {activityLogs.slice(0, 5).map(log => (
              <div key={log.id} className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs flex items-start space-x-3">
                <Badge label={log.activityType} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">{log.entityName}</p>
                  <p className="text-[11px] text-slate-500">{log.details}</p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    By {log.performedBy} ({log.performedRole}) • {log.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
