import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { Pagination } from '../common/Pagination';
import { PurchaseModal } from '../modals/PurchaseModal';
import type { Purchase } from '../../types';
import { formatCurrency } from '../../utils/helpers';
import { exportToExcel } from '../../utils/exportUtils';
import {
  Plus, Search, RefreshCw, ArrowLeft, Edit3, Trash2,
  FileText, FileCheck
} from 'lucide-react';

export const PurchaseView: React.FC = () => {
  const { purchases, deletePurchase, navigateTo, currentUser } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [productFilter, setProductFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPurchase, setEditingPurchase] = useState<Purchase | null>(null);

  // Compute Metrics
  const totalCount = purchases.length;
  const totalAmount = purchases.reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = purchases.filter(p => p.paymentStatus === 'Pending' || p.paymentStatus === 'Partial').reduce((sum, p) => sum + p.amount, 0);
  const paidAmount = purchases.filter(p => p.paymentStatus === 'Paid').reduce((sum, p) => sum + p.amount, 0);

  // Filtered List
  const filteredPurchases = purchases.filter(p => {
    const matchesSearch =
      p.poNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.itemDetails.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPayment = paymentFilter === 'All' || p.paymentStatus === paymentFilter;
    const matchesProduct = productFilter === 'All' || p.productType === productFilter;

    return matchesSearch && matchesPayment && matchesProduct;
  });

  const itemsPerPage = 10;
  const paginatedPurchases = filteredPurchases.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const canEdit = currentUser?.role !== 'Viewer';

  const handleEdit = (p: Purchase) => {
    setEditingPurchase(p);
    setIsModalOpen(true);
  };

  const handleDelete = (p: Purchase) => {
    if (confirm(`Are you sure you want to delete Purchase Order ${p.poNo}?`)) {
      deletePurchase(p.id);
    }
  };

  const handleExport = () => {
    const exportData = filteredPurchases.map((p, idx) => ({
      'S.No': idx + 1,
      'PO Number': p.poNo,
      'Invoice Number': p.invoiceNo,
      'Vendor Name': p.vendorName,
      'Product Type': p.productType,
      'Item Details': p.itemDetails,
      'Quantity': p.quantity,
      'Purchase Date': p.purchaseDate,
      'Total Amount (INR)': p.amount,
      'Payment Status': p.paymentStatus,
      'Warranty Terms': p.warranty
    }));
    exportToExcel(exportData, 'URCTS_Purchase_Orders');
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
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Purchase & Procurement Directory</h2>
            <p className="text-xs text-slate-500">Track hardware & software procurement orders, payments, invoices, and attached POs.</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExport}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-2"
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>Export Orders</span>
          </button>

          {canEdit && (
            <button
              onClick={() => { setEditingPurchase(null); setIsModalOpen(true); }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-500/20 flex items-center space-x-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Purchase Order</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="text-xs font-semibold text-slate-500 uppercase">Total Purchase Orders</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{totalCount}</p>
        </div>
        <div className="p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-2xl">
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 uppercase">Total Procured Expense</p>
          <p className="text-xl font-extrabold text-blue-950 dark:text-blue-100 mt-1">{formatCurrency(totalAmount)}</p>
        </div>
        <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase">Pending Payment</p>
          <p className="text-xl font-extrabold text-amber-950 dark:text-amber-100 mt-1">{formatCurrency(pendingAmount)}</p>
        </div>
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase">Settled Payments</p>
          <p className="text-xl font-extrabold text-emerald-950 dark:text-emerald-100 mt-1">{formatCurrency(paidAmount)}</p>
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
            placeholder="Search PO No, Invoice, Vendor, Item..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <select
            value={paymentFilter}
            onChange={e => { setPaymentFilter(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-700 dark:text-slate-200"
          >
            <option value="All">All Payment Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Partial">Partial</option>
            <option value="Overdue">Overdue</option>
          </select>

          <select
            value={productFilter}
            onChange={e => { setProductFilter(e.target.value); setCurrentPage(1); }}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-slate-700 dark:text-slate-200"
          >
            <option value="All">All Categories</option>
            <option value="Hardware">Hardware</option>
            <option value="Software">Software</option>
            <option value="Other">Other</option>
          </select>

          <button
            onClick={() => { setSearchTerm(''); setPaymentFilter('All'); setProductFilter('All'); setCurrentPage(1); }}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Refresh List"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
        </div>

      </div>

      {/* Purchase Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">PO & Invoice No</th>
                <th className="py-3 px-4">Vendor Partner</th>
                <th className="py-3 px-4">Product Category & Details</th>
                <th className="py-3 px-4">Purchase Date</th>
                <th className="py-3 px-4">Amount (₹)</th>
                <th className="py-3 px-4">Payment Status</th>
                <th className="py-3 px-4">Attached Documents</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedPurchases.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No purchase orders found matching filter.
                  </td>
                </tr>
              ) : (
                paginatedPurchases.map(purchase => (
                  <tr key={purchase.id} className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-blue-700 dark:text-blue-400">{purchase.poNo}</p>
                      <p className="text-[10px] text-slate-400 font-mono">Inv: {purchase.invoiceNo || 'N/A'}</p>
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200">
                      {purchase.vendorName}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800 dark:text-slate-200 max-w-[200px] truncate" title={purchase.itemDetails}>
                        {purchase.itemDetails}
                      </p>
                      <span className="inline-block px-1.5 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 font-medium">
                        {purchase.productType} • Qty: {purchase.quantity}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 font-medium">
                      {purchase.purchaseDate}
                    </td>

                    <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-slate-100">
                      {formatCurrency(purchase.amount)}
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge label={purchase.paymentStatus} />
                    </td>

                    <td className="py-3.5 px-4">
                      {purchase.documents.length === 0 ? (
                        <span className="text-[10px] text-slate-400 italic">No attachments</span>
                      ) : (
                        <div className="flex items-center space-x-1">
                          {purchase.documents.map(d => (
                            <button
                              key={d.id}
                              onClick={() => {
                                if (d.fileData) {
                                  const win = window.open();
                                  if (win) win.document.write(`<iframe src="${d.fileData}" frameborder="0" style="border:0; width:100%; height:100%;" allowfullscreen></iframe>`);
                                } else {
                                  alert(`Opening ${d.name}`);
                                }
                              }}
                              className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 hover:bg-blue-200 transition-colors"
                              title={d.name}
                            >
                              <FileCheck className="w-3 h-3 inline mr-1" />
                              {d.docType.split(' ')[0]}
                            </button>
                          ))}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-1">
                      <button
                        onClick={() => handleEdit(purchase)}
                        className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        title="Edit Order"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {canEdit && (
                        <button
                          onClick={() => handleDelete(purchase)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                          title="Delete Order"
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
          totalItems={filteredPurchases.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Purchase Modal */}
      <PurchaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        purchaseToEdit={editingPurchase}
      />

    </div>
  );
};
