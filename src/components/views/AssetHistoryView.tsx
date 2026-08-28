import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { Pagination } from '../common/Pagination';
import { exportToExcel } from '../../utils/exportUtils';
import {
  History, Search, RefreshCw, ArrowLeft, Activity, FileText,
  Clock, Shield, User as UserIcon
} from 'lucide-react';

export const AssetHistoryView: React.FC = () => {
  const { activityLogs, navigateTo } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const totalActivities = activityLogs.length;
  const latestActivity = activityLogs[0];

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch =
      log.entityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.performedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'All' || log.activityType === typeFilter;
    return matchesSearch && matchesType;
  });

  const itemsPerPage = 10;
  const paginatedLogs = filteredLogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleExport = () => {
    const exportData = filteredLogs.map((l, idx) => ({
      'S.No': idx + 1,
      'Timestamp': l.timestamp,
      'Activity Type': l.activityType,
      'Target Entity': l.entityName,
      'Performed By': l.performedBy,
      'User Role': l.performedRole,
      'Details': l.details
    }));
    exportToExcel(exportData, 'URCTS_Activity_Audit_Logs');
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
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Asset History & Audit Logs</h2>
            <p className="text-xs text-slate-500">Immutable record of all hardware assignments, software renewals, and user changes.</p>
          </div>
        </div>

        <button
          onClick={handleExport}
          className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-2 self-start sm:self-auto"
        >
          <FileText className="w-4 h-4 text-blue-600" />
          <span>Export Logs</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Total Logged Activities</p>
            <p className="text-3xl font-extrabold text-blue-600 mt-1">{totalActivities}</p>
          </div>
          <Activity className="w-8 h-8 text-blue-500/30" />
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase">Most Recent System Event</p>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1 truncate max-w-xs">{latestActivity?.entityName || 'None'}</p>
            <p className="text-[10px] text-slate-500">{latestActivity?.timestamp} • {latestActivity?.performedBy}</p>
          </div>
          <Clock className="w-8 h-8 text-blue-500/30" />
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            placeholder="Search entity, action details, user..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>

        {/* Type Filter */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <select
            value={typeFilter}
            onChange={e => { setTypeFilter(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-700 dark:text-slate-200"
          >
            <option value="All">All Activity Types</option>
            <option value="Created">Created</option>
            <option value="Updated">Updated</option>
            <option value="Deleted">Deleted</option>
            <option value="Assigned">Assigned</option>
            <option value="Unassigned">Unassigned</option>
            <option value="Expiry">Expiry Warning</option>
            <option value="Purchase">Purchase Order</option>
          </select>

          <button
            onClick={() => { setSearchTerm(''); setTypeFilter('All'); setCurrentPage(1); }}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Refresh Logs"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
        </div>

      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Activity</th>
                <th className="py-3 px-4">Target Item</th>
                <th className="py-3 px-4">Performed By</th>
                <th className="py-3 px-4">Details / Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    No activity logs found.
                  </td>
                </tr>
              ) : (
                paginatedLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-slate-500 dark:text-slate-400">
                      {log.timestamp}
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge label={log.activityType} />
                    </td>

                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100">
                      {log.entityName}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{log.performedBy}</p>
                      <p className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">{log.performedRole}</p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 font-medium">
                      {log.details}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalItems={filteredLogs.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

    </div>
  );
};
