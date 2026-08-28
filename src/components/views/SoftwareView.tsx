import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { Pagination } from '../common/Pagination';
import { SoftwareModal } from '../modals/SoftwareModal';
import type { Software } from '../../types';
import { getDaysRemaining, getDaysRemainingBadgeColor, formatCurrency } from '../../utils/helpers';
import { exportToExcel } from '../../utils/exportUtils';
import {
  Plus, Search, RefreshCw, ArrowLeft, Edit3, Trash2,
  FileText
} from 'lucide-react';

export const SoftwareView: React.FC = () => {
  const { software, deleteSoftware, navigateTo, navigationFilter, setNavigationFilter, currentUser } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTabFilter, setActiveTabFilter] = useState<'All' | 'Active' | 'Expiring' | 'Critical' | 'Expired'>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSoftware, setEditingSoftware] = useState<Software | null>(null);

  // Apply incoming navigation filter from Dashboard
  useEffect(() => {
    if (navigationFilter && navigationFilter.type === 'status') {
      const val = navigationFilter.value as any;
      if (['All', 'Active', 'Expiring', 'Critical', 'Expired'].includes(val)) {
        setActiveTabFilter(val);
      }
      setNavigationFilter(null);
    }
  }, [navigationFilter, setNavigationFilter]);

  // Compute Metrics
  const totalCount = software.length;
  const activeCount = software.filter(s => s.status === 'Active').length;
  const expiringCount = software.filter(s => {
    const d = getDaysRemaining(s.expiryDate);
    return d > 0 && d <= 45;
  }).length;
  const criticalCount = software.filter(s => {
    const d = getDaysRemaining(s.expiryDate);
    return d > 0 && d <= 15;
  }).length;
  const expiredCount = software.filter(s => getDaysRemaining(s.expiryDate) <= 0).length;

  // Filter Software List
  const filteredSoftware = software.filter(sw => {
    const days = getDaysRemaining(sw.expiryDate);
    const matchesSearch =
      sw.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sw.publisher.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sw.category.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesFilter = true;
    if (activeTabFilter === 'Active') matchesFilter = sw.status === 'Active';
    if (activeTabFilter === 'Expiring') matchesFilter = days > 0 && days <= 45;
    if (activeTabFilter === 'Critical') matchesFilter = days > 0 && days <= 15;
    if (activeTabFilter === 'Expired') matchesFilter = days <= 0;

    return matchesSearch && matchesFilter;
  });

  const itemsPerPage = 10;
  const paginatedSoftware = filteredSoftware.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const canEdit = currentUser?.role !== 'Viewer';

  const handleEdit = (sw: Software) => {
    setEditingSoftware(sw);
    setIsModalOpen(true);
  };

  const handleDelete = (sw: Software) => {
    if (confirm(`Are you sure you want to delete software license ${sw.name}?`)) {
      deleteSoftware(sw.id);
    }
  };

  const handleExport = () => {
    const exportData = filteredSoftware.map((s, idx) => ({
      'S.No': idx + 1,
      'Software Name': s.name,
      'Publisher': s.publisher,
      'Category': s.category,
      'Version': s.version,
      'License Type': s.licenseType,
      'Total Seats': s.quantity,
      'Assigned Seats': s.assignedQty,
      'Purchase Date': s.purchaseDate,
      'Expiry Date': s.expiryDate,
      'Days Remaining': getDaysRemaining(s.expiryDate),
      'Total Cost (INR)': s.cost,
      'Status': s.status
    }));
    exportToExcel(exportData, 'URCTS_Software_Inventory');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigateTo('dashboard')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Software License Inventory</h2>
            <p className="text-xs text-slate-500">Track SAAS subscriptions, desktop applications, compliance, and expiration alerts.</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExport}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-2"
          >
            <FileText className="w-4 h-4 text-teal-600" />
            <span>Export Excel</span>
          </button>

          {canEdit && (
            <button
              onClick={() => { setEditingSoftware(null); setIsModalOpen(true); }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-500/20 flex items-center space-x-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Software License</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div
          onClick={() => setActiveTabFilter('All')}
          className={`p-4 rounded-2xl border cursor-pointer transition-all ${
            activeTabFilter === 'All' ? 'bg-blue-50 dark:bg-blue-950 border-blue-300' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}
        >
          <p className="text-xs font-semibold text-slate-500 uppercase">Total Software</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{totalCount}</p>
        </div>

        <div
          onClick={() => setActiveTabFilter('Active')}
          className={`p-4 rounded-2xl border cursor-pointer transition-all ${
            activeTabFilter === 'Active' ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-300' : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
          }`}
        >
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase">Active Licenses</p>
          <p className="text-2xl font-extrabold text-emerald-950 dark:text-emerald-100 mt-1">{activeCount}</p>
        </div>

        <div
          onClick={() => setActiveTabFilter('Expiring')}
          className={`p-4 rounded-2xl border cursor-pointer transition-all ${
            activeTabFilter === 'Expiring' ? 'bg-amber-100 dark:bg-amber-950 border-amber-300' : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800'
          }`}
        >
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase">Expiring Soon</p>
          <p className="text-2xl font-extrabold text-amber-950 dark:text-amber-100 mt-1">{expiringCount}</p>
        </div>

        <div
          onClick={() => setActiveTabFilter('Critical')}
          className={`p-4 rounded-2xl border cursor-pointer transition-all ${
            activeTabFilter === 'Critical' ? 'bg-rose-100 dark:bg-rose-950 border-rose-300' : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800'
          }`}
        >
          <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 uppercase">Critical (&lt;15 Days)</p>
          <p className="text-2xl font-extrabold text-rose-950 dark:text-rose-100 mt-1">{criticalCount}</p>
        </div>

        <div
          onClick={() => setActiveTabFilter('Expired')}
          className={`p-4 rounded-2xl border cursor-pointer transition-all ${
            activeTabFilter === 'Expired' ? 'bg-slate-200 dark:bg-slate-800 border-slate-400' : 'bg-slate-100 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
          }`}
        >
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase">Expired Licenses</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{expiredCount}</p>
        </div>
      </div>

      {/* Toolbar & Filter Tabs */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            placeholder="Search software, publisher, category..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>

        {/* Status Filter Tab Buttons */}
        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto">
          {(['All', 'Active', 'Expiring', 'Critical', 'Expired'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTabFilter(tab); setCurrentPage(1); }}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                activeTabFilter === tab
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}

          <button
            onClick={() => { setSearchTerm(''); setActiveTabFilter('All'); setCurrentPage(1); }}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
        </div>

      </div>

      {/* Software Inventory Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">Software & Publisher</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Version & License</th>
                <th className="py-3 px-4">Seat Utilization</th>
                <th className="py-3 px-4">Purchase Date</th>
                <th className="py-3 px-4">Expiry Date</th>
                <th className="py-3 px-4">Days Remaining</th>
                <th className="py-3 px-4">Total Cost</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedSoftware.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-400">
                    No software licenses found matching filter.
                  </td>
                </tr>
              ) : (
                paginatedSoftware.map(sw => {
                  const days = getDaysRemaining(sw.expiryDate);
                  const badgeColor = getDaysRemainingBadgeColor(days);
                  return (
                    <tr key={sw.id} className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors">
                      
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-slate-900 dark:text-slate-100">{sw.name}</p>
                        <p className="text-[11px] text-slate-500">{sw.publisher}</p>
                      </td>

                      <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-300">
                        {sw.category}
                      </td>

                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{sw.version}</p>
                        <span className="inline-block px-1.5 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 font-medium">
                          {sw.licenseType}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <p className="font-bold text-slate-800 dark:text-slate-200">
                          {sw.assignedQty} / {sw.quantity} Seats
                        </p>
                        <div className="w-24 bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-1 overflow-hidden">
                          <div
                            className="bg-blue-600 h-full rounded-full"
                            style={{ width: `${Math.min(100, (sw.assignedQty / sw.quantity) * 100)}%` }}
                          ></div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 font-medium">
                        {sw.purchaseDate}
                      </td>

                      <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200">
                        {sw.expiryDate}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${badgeColor}`}>
                          {days < 0 ? `Expired (${Math.abs(days)}d ago)` : `${days} Days Left`}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100">
                        {formatCurrency(sw.cost)}
                      </td>

                      <td className="py-3.5 px-4">
                        <Badge label={sw.status} />
                      </td>

                      <td className="py-3.5 px-4 text-right space-x-1">
                        <button
                          onClick={() => handleEdit(sw)}
                          className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="Edit Software"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {canEdit && (
                          <button
                            onClick={() => handleDelete(sw)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                            title="Delete Software"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalItems={filteredSoftware.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Software Modal */}
      <SoftwareModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        softwareToEdit={editingSoftware}
      />

    </div>
  );
};
