import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../common/StatCard';
import { Pagination } from '../common/Pagination';
import { Badge } from '../common/Badge';
import { AssetModal } from '../modals/AssetModal';
import type { Asset } from '../../types';
import { formatCurrency } from '../../utils/helpers';
import { exportToExcel } from '../../utils/exportUtils';
import {
  Plus, Search, RefreshCw, ArrowLeft, Edit3, Trash2,
  FileText
} from 'lucide-react';

export const HardwareView: React.FC = () => {
  const { assets, deleteAsset, navigateTo, navigationFilter, setNavigationFilter, currentUser } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [viewingAsset, setViewingAsset] = useState<Asset | null>(null);

  // Apply navigation filter if redirected from Dashboard
  useEffect(() => {
    if (navigationFilter && navigationFilter.type === 'status') {
      setStatusFilter(navigationFilter.value || 'All');
      setNavigationFilter(null);
    }
  }, [navigationFilter, setNavigationFilter]);

  // Compute Metrics
  const totalCount = assets.length;
  const inStockCount = assets.filter(a => a.status === 'In Stock').length;
  const assignedCount = assets.filter(a => a.status === 'Assigned').length;
  const repairCount = assets.filter(a => a.status === 'Repair').length;
  const scrapCount = assets.filter(a => a.status === 'Scrap').length;

  // Filtered Assets
  const filteredAssets = assets.filter(a => {
    const matchesSearch =
      a.assetTag.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.configuration.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchesType = typeFilter === 'All' || a.assetType === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Paginate 10 per page
  const itemsPerPage = 10;
  const paginatedAssets = filteredAssets.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const canEdit = currentUser?.role !== 'Viewer';

  const handleEdit = (asset: Asset, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingAsset(asset);
    setIsModalOpen(true);
  };

  const handleDelete = (asset: Asset, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete hardware asset ${asset.assetTag} (${asset.model})?`)) {
      deleteAsset(asset.id);
    }
  };

  const handleExport = () => {
    const exportData = filteredAssets.map((a, idx) => ({
      'S.No': idx + 1,
      'Asset Tag': a.assetTag,
      'Asset Type': a.assetType,
      'Model': a.model,
      'Configuration': a.configuration,
      'RAM': a.ram,
      'Storage': a.storage,
      'Employee Name': a.employeeName,
      'Employee ID': a.employeeId,
      'Status': a.status,
      'Purchase Date': a.dop,
      'Warranty Expiry': a.warrantyExpiry,
      'Cost (INR)': a.cost,
      'Department': a.department
    }));
    exportToExcel(exportData, 'URCTS_Hardware_Inventory');
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Back Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigateTo('dashboard')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Hardware Asset Directory</h2>
            <p className="text-xs text-slate-500">Manage desktop workstations, laptops, servers, and warranty schedules.</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExport}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-2"
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>Export Excel</span>
          </button>

          {canEdit && (
            <button
              onClick={() => { setEditingAsset(null); setIsModalOpen(true); }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-500/20 flex items-center space-x-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Hardware Asset</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="text-xs font-semibold text-slate-500 uppercase">Total Hardware</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{totalCount}</p>
        </div>
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase">In Stock</p>
          <p className="text-2xl font-extrabold text-emerald-950 dark:text-emerald-100 mt-1">{inStockCount}</p>
        </div>
        <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase">In Repair</p>
          <p className="text-2xl font-extrabold text-amber-950 dark:text-amber-100 mt-1">{repairCount}</p>
        </div>
        <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl">
          <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 uppercase">Scrapped</p>
          <p className="text-2xl font-extrabold text-rose-950 dark:text-rose-100 mt-1">{scrapCount}</p>
        </div>
      </div>

      {/* Toolbar Controls */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            placeholder="Search by tag, model, employee, RAM..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-700 dark:text-slate-200"
          >
            <option value="All">All Statuses</option>
            <option value="In Stock">In Stock</option>
            <option value="Assigned">Assigned</option>
            <option value="Repair">Repair</option>
            <option value="Scrap">Scrap</option>
          </select>

          <select
            value={typeFilter}
            onChange={e => { setTypeFilter(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-700 dark:text-slate-200"
          >
            <option value="All">All Types</option>
            <option value="Laptop">Laptop</option>
            <option value="Monitor">Monitor</option>
            <option value="Desktop">Desktop</option>
            <option value="Server">Server</option>
          </select>

          <button
            onClick={() => { setSearchTerm(''); setStatusFilter('All'); setTypeFilter('All'); setCurrentPage(1); }}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Refresh List"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
        </div>

      </div>

      {/* Paginated Asset Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">S.No</th>
                <th className="py-3 px-4">Asset Tag</th>
                <th className="py-3 px-4">Assigned Employee</th>
                <th className="py-3 px-4">Type & Model</th>
                <th className="py-3 px-4">Config / RAM</th>
                <th className="py-3 px-4">DOP</th>
                <th className="py-3 px-4">Warranty Expiry</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedAssets.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-400">
                    No hardware assets found matching search criteria.
                  </td>
                </tr>
              ) : (
                paginatedAssets.map((asset, index) => {
                  const globalSNo = (currentPage - 1) * itemsPerPage + index + 1;
                  return (
                    <tr
                      key={asset.id}
                      onClick={() => setViewingAsset(asset)}
                      className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4 font-semibold text-slate-400">{globalSNo}</td>

                      <td className="py-3.5 px-4 font-bold text-blue-700 dark:text-blue-400">
                        {asset.assetTag}
                      </td>

                      <td className="py-3.5 px-4">
                        {asset.employeeId !== 'N/A' ? (
                          <div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigateTo('employee');
                              }}
                              className="font-bold text-slate-800 dark:text-slate-200 hover:text-blue-600 underline text-left"
                            >
                              {asset.employeeName}
                            </button>
                            <p className="text-[10px] text-slate-400">{asset.employeeId}</p>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Unassigned (Stock)</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{asset.model}</p>
                        <span className="inline-block px-1.5 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                          {asset.assetType}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <p className="text-slate-700 dark:text-slate-300 font-medium truncate max-w-[150px]" title={asset.configuration}>
                          {asset.configuration}
                        </p>
                        <p className="text-[10px] text-slate-400">{asset.ram} | {asset.storage}</p>
                      </td>

                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 font-medium">
                        {asset.dop}
                      </td>

                      <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300">
                        {asset.warrantyExpiry}
                      </td>

                      <td className="py-3.5 px-4">
                        <Badge label={asset.status} />
                      </td>

                      <td className="py-3.5 px-4 text-right space-x-1" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={e => handleEdit(asset, e)}
                          className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          title="Edit Asset"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {canEdit && (
                          <button
                            onClick={e => handleDelete(asset, e)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                            title="Delete Asset"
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
          totalItems={filteredAssets.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Asset Modal for Add/Edit */}
      <AssetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        assetToEdit={editingAsset}
      />

      {/* Detail Viewer Modal when row clicked */}
      {viewingAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-blue-600 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded">
                  {viewingAsset.assetTag}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">{viewingAsset.model}</h3>
              </div>
              <Badge label={viewingAsset.status} />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-slate-400 font-medium">Asset Type</p>
                <p className="font-bold text-slate-800 dark:text-slate-200">{viewingAsset.assetType}</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Purchase Cost</p>
                <p className="font-bold text-slate-800 dark:text-slate-200">{formatCurrency(viewingAsset.cost)}</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Assigned Employee</p>
                <p className="font-bold text-blue-600">{viewingAsset.employeeName} ({viewingAsset.employeeId})</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Department</p>
                <p className="font-bold text-slate-800 dark:text-slate-200">{viewingAsset.department}</p>
              </div>
              <div className="col-span-2">
                <p className="text-slate-400 font-medium">Configuration</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{viewingAsset.configuration}</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">RAM / Storage</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{viewingAsset.ram} • {viewingAsset.storage}</p>
              </div>
              <div>
                <p className="text-slate-400 font-medium">Warranty Expiry</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{viewingAsset.warrantyExpiry}</p>
              </div>
            </div>

            {viewingAsset.remark && (
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs">
                <p className="text-slate-400 font-semibold mb-0.5">Remark Note</p>
                <p className="text-slate-700 dark:text-slate-300">{viewingAsset.remark}</p>
              </div>
            )}

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setViewingAsset(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
