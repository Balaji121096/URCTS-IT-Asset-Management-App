import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { Pagination } from '../common/Pagination';
import { VendorModal } from '../modals/VendorModal';
import type { Vendor } from '../../types';
import { DocUploader } from '../common/DocUploader';
import { exportToExcel } from '../../utils/exportUtils';
import {
  Plus, Search, RefreshCw, ArrowLeft, Edit3, Trash2,
  FileText, ShieldCheck, Eye, FileCheck
} from 'lucide-react';

export const VendorView: React.FC = () => {
  const { vendors, deleteVendor, addVendorDoc, deleteVendorDoc, navigateTo, currentUser } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);
  const [viewingVendor, setViewingVendor] = useState<Vendor | null>(null);

  // Compute Metrics
  const totalVendors = vendors.length;
  const activeVendors = vendors.filter(v => v.status === 'Active').length;
  const inactiveVendors = vendors.filter(v => v.status === 'Inactive' || v.status === 'Blacklisted').length;

  // Filtered List
  const filteredVendors = vendors.filter(v => {
    const matchesSearch =
      v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.gstNo.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const itemsPerPage = 10;
  const paginatedVendors = filteredVendors.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const canEdit = currentUser?.role !== 'Viewer';

  const handleEdit = (v: Vendor, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingVendor(v);
    setIsModalOpen(true);
  };

  const handleDelete = (v: Vendor, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete vendor ${v.name} (${v.code})?`)) {
      deleteVendor(v.id);
    }
  };

  const handleExport = () => {
    const exportData = filteredVendors.map((v, idx) => ({
      'S.No': idx + 1,
      'Vendor Code': v.code,
      'Vendor Name': v.name,
      'Contact Person': v.contactPerson,
      'Email': v.email,
      'Phone': v.phone,
      'GST Number': v.gstNo,
      'Location': v.location,
      'Status': v.status,
      'Documents Count': v.documents.length
    }));
    exportToExcel(exportData, 'URCTS_Vendor_Directory');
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
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Vendor Directory & Document Vault</h2>
            <p className="text-xs text-slate-500">Manage hardware & software suppliers, GST tax cards, and agreement documents.</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExport}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-2"
          >
            <FileText className="w-4 h-4 text-blue-600" />
            <span>Export Vendors</span>
          </button>

          {canEdit && (
            <button
              onClick={() => { setEditingVendor(null); setIsModalOpen(true); }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-500/20 flex items-center space-x-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Vendor Partner</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="text-xs font-semibold text-slate-500 uppercase">Total Vendors</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{totalVendors}</p>
        </div>
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase">Active Suppliers</p>
          <p className="text-2xl font-extrabold text-emerald-950 dark:text-emerald-100 mt-1">{activeVendors}</p>
        </div>
        <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl">
          <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 uppercase">Inactive / Blacklisted</p>
          <p className="text-2xl font-extrabold text-rose-950 dark:text-rose-100 mt-1">{inactiveVendors}</p>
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
            placeholder="Search vendor code, name, GST, person..."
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
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Blacklisted">Blacklisted</option>
          </select>

          <button
            onClick={() => { setSearchTerm(''); setStatusFilter('All'); setCurrentPage(1); }}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Refresh List"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
        </div>

      </div>

      {/* Vendor Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">Vendor Code & Name</th>
                <th className="py-3 px-4">Contact Person</th>
                <th className="py-3 px-4">Phone & Email</th>
                <th className="py-3 px-4">GST Number</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Uploaded Vault Docs</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedVendors.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No vendors found matching filter.
                  </td>
                </tr>
              ) : (
                paginatedVendors.map(vendor => (
                  <tr
                    key={vendor.id}
                    onClick={() => setViewingVendor(vendor)}
                    className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <button className="font-bold text-blue-700 dark:text-blue-400 hover:underline text-left block">
                        {vendor.name}
                      </button>
                      <p className="text-[10px] text-slate-400 font-mono font-semibold">{vendor.code}</p>
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200">
                      {vendor.contactPerson}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-medium text-slate-700 dark:text-slate-300">{vendor.phone}</p>
                      <p className="text-[10px] text-slate-400">{vendor.email}</p>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-semibold text-slate-700 dark:text-slate-300">
                      {vendor.gstNo || 'N/A'}
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-600 dark:text-slate-400">
                      {vendor.location}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        <FileCheck className="w-3.5 h-3.5 text-blue-500 mr-1" />
                        {vendor.documents.length} Documents
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge label={vendor.status} />
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-1" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => setViewingVendor(vendor)}
                        className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        title="View Vendor & Documents"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={e => handleEdit(vendor, e)}
                        className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        title="Edit Vendor"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {canEdit && (
                        <button
                          onClick={e => handleDelete(vendor, e)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                          title="Delete Vendor"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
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
          totalItems={filteredVendors.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Vendor Modal */}
      <VendorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        vendorToEdit={editingVendor}
      />

      {/* Vendor Details & Document Management Vault Modal */}
      {viewingVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-blue-600 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded font-mono">
                  {viewingVendor.code}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">{viewingVendor.name}</h3>
                <p className="text-xs text-slate-500">{viewingVendor.contactPerson} • {viewingVendor.email} • {viewingVendor.phone}</p>
              </div>
              <Badge label={viewingVendor.status} />
            </div>

            {/* Document Upload & Vault List Section */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Vendor Company Document Vault</span>
              </h4>

              {/* Upload new document widget */}
              {canEdit && (
                <DocUploader
                  label="Upload New Vendor Document (GST, MSME, Agreement, PAN)"
                  docType="Company Document"
                  onDocChange={doc => {
                    addVendorDoc(viewingVendor.id, {
                      docType: doc.name.toLowerCase().includes('gst') ? 'GST Certificate' : 'Vendor Agreement',
                      name: doc.name,
                      fileData: doc.fileData,
                      fileSize: doc.fileSize
                    });
                    // Refresh viewing vendor ref
                    const updatedV = vendors.find(v => v.id === viewingVendor.id);
                    if (updatedV) setViewingVendor(updatedV);
                  }}
                />
              )}

              {/* Documents List */}
              <div className="space-y-2 mt-3">
                {viewingVendor.documents.length === 0 ? (
                  <p className="text-xs text-slate-400 italic p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    No vendor documents uploaded yet.
                  </p>
                ) : (
                  viewingVendor.documents.map(doc => (
                    <div key={doc.id} className="p-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl text-xs flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200">{doc.name}</p>
                          <p className="text-[10px] text-slate-400">{doc.docType} • Uploaded {doc.uploadDate} ({doc.fileSize})</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <button
                          onClick={() => {
                            if (doc.fileData) {
                              const win = window.open();
                              if (win) win.document.write(`<iframe src="${doc.fileData}" frameborder="0" style="border:0; width:100%; height:100%;" allowfullscreen></iframe>`);
                            } else {
                              alert(`Previewing file: ${doc.name}`);
                            }
                          }}
                          className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-semibold text-[11px]"
                        >
                          View Document
                        </button>
                        {canEdit && (
                          <button
                            onClick={() => {
                              deleteVendorDoc(viewingVendor.id, doc.id);
                              const updatedV = vendors.find(v => v.id === viewingVendor.id);
                              if (updatedV) setViewingVendor(updatedV);
                            }}
                            className="p-1 rounded-lg text-rose-600 hover:bg-rose-100"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setViewingVendor(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                Close Vault
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
