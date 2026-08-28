import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { exportToExcel, exportToPDF, printReport } from '../../utils/exportUtils';
import { formatCurrency } from '../../utils/helpers';
import {
  FileSpreadsheet, FileText, Printer, Filter, RotateCcw,
  TrendingUp, PieChart, DollarSign, ArrowLeft
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { assets, purchases, vendors, employees, masterData, navigateTo } = useApp();

  const [reportType, setReportType] = useState<'Asset' | 'Purchase'>('Asset');

  // Asset Report Filters
  const [assetFromDate, setAssetFromDate] = useState('2021-01-01');
  const [assetToDate, setAssetToDate] = useState('2026-12-31');
  const [assetStatus, setAssetStatus] = useState('All');
  const [assetEmpId, setAssetEmpId] = useState('');
  const [assetLocation, setAssetLocation] = useState('All');

  // Purchase Report Filters
  const [purchaseFromDate, setPurchaseFromDate] = useState('2021-01-01');
  const [purchaseToDate, setPurchaseToDate] = useState('2026-12-31');
  const [purchaseVendorId, setPurchaseVendorId] = useState('All');
  const [purchasePoNo, setPurchasePoNo] = useState('');
  const [purchasePaymentStatus, setPurchasePaymentStatus] = useState('All');

  // Handle Reset Filters
  const handleReset = () => {
    setAssetFromDate('2021-01-01');
    setAssetToDate('2026-12-31');
    setAssetStatus('All');
    setAssetEmpId('');
    setAssetLocation('All');

    setPurchaseFromDate('2021-01-01');
    setPurchaseToDate('2026-12-31');
    setPurchaseVendorId('All');
    setPurchasePoNo('');
    setPurchasePaymentStatus('All');
  };

  // Filtered Data Sets
  const filteredAssets = assets.filter(a => {
    const dopDate = a.dop;
    const dateOk = dopDate >= assetFromDate && dopDate <= assetToDate;
    const statusOk = assetStatus === 'All' || a.status === assetStatus;
    const empOk = !assetEmpId || a.employeeId.toLowerCase().includes(assetEmpId.toLowerCase());
    const locOk = assetLocation === 'All' || a.location === assetLocation;
    return dateOk && statusOk && empOk && locOk;
  });

  const filteredPurchases = purchases.filter(p => {
    const pDate = p.purchaseDate;
    const dateOk = pDate >= purchaseFromDate && pDate <= purchaseToDate;
    const vendorOk = purchaseVendorId === 'All' || p.vendorId === purchaseVendorId;
    const poOk = !purchasePoNo || p.poNo.toLowerCase().includes(purchasePoNo.toLowerCase());
    const paymentOk = purchasePaymentStatus === 'All' || p.paymentStatus === purchasePaymentStatus;
    return dateOk && vendorOk && poOk && paymentOk;
  });

  // Export Excel
  const handleExportExcel = () => {
    if (reportType === 'Asset') {
      const rows = filteredAssets.map((a, idx) => ({
        'S.No': idx + 1,
        'Asset Tag': a.assetTag,
        'Type': a.assetType,
        'Model': a.model,
        'Employee': a.employeeName,
        'Employee ID': a.employeeId,
        'Status': a.status,
        'DOP': a.dop,
        'Warranty Expiry': a.warrantyExpiry,
        'Cost (INR)': a.cost,
        'Location': a.location
      }));
      exportToExcel(rows, 'URCTS_All_Asset_Report');
    } else {
      const rows = filteredPurchases.map((p, idx) => ({
        'S.No': idx + 1,
        'PO No': p.poNo,
        'Invoice No': p.invoiceNo,
        'Vendor': p.vendorName,
        'Product Category': p.productType,
        'Item Details': p.itemDetails,
        'Amount (INR)': p.amount,
        'Payment Status': p.paymentStatus,
        'Purchase Date': p.purchaseDate
      }));
      exportToExcel(rows, 'URCTS_Purchase_Financial_Report');
    }
  };

  // Export PDF
  const handleExportPDF = () => {
    if (reportType === 'Asset') {
      const headers = ['S.No', 'Asset Tag', 'Type', 'Model', 'Employee', 'Status', 'DOP', 'Warranty', 'Cost (₹)'];
      const rows = filteredAssets.map((a, idx) => [
        idx + 1, a.assetTag, a.assetType, a.model, a.employeeName, a.status, a.dop, a.warrantyExpiry, formatCurrency(a.cost)
      ]);
      exportToPDF('All Asset & Inventory Lifecycle Report', headers, rows, 'URCTS_Asset_Report');
    } else {
      const headers = ['S.No', 'PO No', 'Invoice No', 'Vendor Name', 'Product Type', 'Amount (₹)', 'Payment Status', 'Date'];
      const rows = filteredPurchases.map((p, idx) => [
        idx + 1, p.poNo, p.invoiceNo, p.vendorName, p.productType, formatCurrency(p.amount), p.paymentStatus, p.purchaseDate
      ]);
      exportToPDF('Procurement & Purchase Financial Report', headers, rows, 'URCTS_Purchase_Report');
    }
  };

  // Print
  const handlePrint = () => {
    if (reportType === 'Asset') {
      const headers = ['S.No', 'Asset Tag', 'Type', 'Model', 'Employee', 'Status', 'Cost'];
      const rows = filteredAssets.map((a, idx) => [
        idx + 1, a.assetTag, a.assetType, a.model, a.employeeName, a.status, formatCurrency(a.cost)
      ]);
      printReport('All Asset Inventory Report', headers, rows);
    } else {
      const headers = ['S.No', 'PO No', 'Vendor', 'Product Details', 'Amount', 'Payment Status', 'Date'];
      const rows = filteredPurchases.map((p, idx) => [
        idx + 1, p.poNo, p.vendorName, p.itemDetails, formatCurrency(p.amount), p.paymentStatus, p.purchaseDate
      ]);
      printReport('Procurement Expense Report', headers, rows);
    }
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
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Report & Analytics Center</h2>
            <p className="text-xs text-slate-500">Generate compliance audit reports, export financial statements, and print inventory lists.</p>
          </div>
        </div>

        {/* Report Export Bar */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportExcel}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center space-x-1.5"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Excel (.xlsx)</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md flex items-center space-x-1.5"
          >
            <FileText className="w-4 h-4" />
            <span>PDF Document</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-1.5"
          >
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Report Selector & Filter Box */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <Filter className="w-5 h-5 text-blue-600" />
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Select Report Type
              </label>
              <select
                value={reportType}
                onChange={e => setReportType(e.target.value as any)}
                className="mt-1 px-4 py-2 bg-blue-50 dark:bg-slate-800 text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-slate-700 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500"
              >
                <option value="Asset">All Asset Inventory Report</option>
                <option value="Purchase">Procurement & Purchase Report</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 text-xs font-semibold flex items-center space-x-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>

        {/* Dynamic Filters Form */}
        {reportType === 'Asset' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">From Date</label>
              <input
                type="date"
                value={assetFromDate}
                onChange={e => setAssetFromDate(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">To Date</label>
              <input
                type="date"
                value={assetToDate}
                onChange={e => setAssetToDate(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Asset Status</label>
              <select
                value={assetStatus}
                onChange={e => setAssetStatus(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              >
                <option value="All">All Statuses</option>
                <option value="In Stock">In Stock</option>
                <option value="Assigned">Assigned</option>
                <option value="Repair">Repair</option>
                <option value="Scrap">Scrap</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Filter by Employee ID</label>
              <input
                type="text"
                value={assetEmpId}
                onChange={e => setAssetEmpId(e.target.value)}
                placeholder="e.g. URCTS-E0101"
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Location</label>
              <select
                value={assetLocation}
                onChange={e => setAssetLocation(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              >
                <option value="All">All Locations</option>
                {masterData.locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">From Date</label>
              <input
                type="date"
                value={purchaseFromDate}
                onChange={e => setPurchaseFromDate(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">To Date</label>
              <input
                type="date"
                value={purchaseToDate}
                onChange={e => setPurchaseToDate(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Vendor Partner</label>
              <select
                value={purchaseVendorId}
                onChange={e => setPurchaseVendorId(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              >
                <option value="All">All Vendors</option>
                {vendors.map(v => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Filter PO / Invoice No</label>
              <input
                type="text"
                value={purchasePoNo}
                onChange={e => setPurchasePoNo(e.target.value)}
                placeholder="e.g. PO-URCTS"
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-slate-500 font-semibold mb-1">Payment Status</label>
              <select
                value={purchasePaymentStatus}
                onChange={e => setPurchasePaymentStatus(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium"
              >
                <option value="All">All Statuses</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Partial">Partial</option>
              </select>
            </div>
          </div>
        )}

      </div>

      {/* Visual Analytics Chart Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">Filtered Records</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-3xl font-black text-blue-600">
            {reportType === 'Asset' ? filteredAssets.length : filteredPurchases.length} Records
          </p>
          <p className="text-[11px] text-slate-400">Total matched report rows</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">Total Portfolio Value</span>
            <DollarSign className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-black text-teal-600 truncate">
            {reportType === 'Asset'
              ? formatCurrency(filteredAssets.reduce((sum, a) => sum + a.cost, 0))
              : formatCurrency(filteredPurchases.reduce((sum, p) => sum + p.amount, 0))}
          </p>
          <p className="text-[11px] text-slate-400">Cumulative financial valuation</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">Active Operational Ratio</span>
            <PieChart className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-3xl font-black text-purple-600">
            {reportType === 'Asset'
              ? `${Math.round((filteredAssets.filter(a => a.status === 'Assigned').length / (filteredAssets.length || 1)) * 100)}%`
              : `${Math.round((filteredPurchases.filter(p => p.paymentStatus === 'Paid').length / (filteredPurchases.length || 1)) * 100)}%`}
          </p>
          <p className="text-[11px] text-slate-400">Deployment efficiency score</p>
        </div>

      </div>

      {/* Generated Report Data Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50/70 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider">
            {reportType === 'Asset' ? 'All Asset Inventory Report Output' : 'Procurement Expense Report Output'}
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Showing {reportType === 'Asset' ? filteredAssets.length : filteredPurchases.length} generated rows
          </span>
        </div>

        <div className="overflow-x-auto">
          {reportType === 'Asset' ? (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 font-semibold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="py-3 px-4">S.No</th>
                  <th className="py-3 px-4">Asset Tag</th>
                  <th className="py-3 px-4">Type & Model</th>
                  <th className="py-3 px-4">Assigned Employee</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Purchase Date</th>
                  <th className="py-3 px-4">Warranty Expiry</th>
                  <th className="py-3 px-4">Cost</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredAssets.map((a, idx) => (
                  <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 text-slate-400 font-semibold">{idx + 1}</td>
                    <td className="py-3 px-4 font-bold text-blue-600">{a.assetTag}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">{a.model} ({a.assetType})</td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{a.employeeName}</td>
                    <td className="py-3 px-4 text-slate-600">{a.location}</td>
                    <td className="py-3 px-4 text-slate-600">{a.dop}</td>
                    <td className="py-3 px-4 text-slate-600">{a.warrantyExpiry}</td>
                    <td className="py-3 px-4 font-bold">{formatCurrency(a.cost)}</td>
                    <td className="py-3 px-4"><span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700">{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 font-semibold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="py-3 px-4">S.No</th>
                  <th className="py-3 px-4">PO Number</th>
                  <th className="py-3 px-4">Invoice No</th>
                  <th className="py-3 px-4">Vendor Partner</th>
                  <th className="py-3 px-4">Product Category</th>
                  <th className="py-3 px-4">Purchase Date</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Payment Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredPurchases.map((p, idx) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 text-slate-400 font-semibold">{idx + 1}</td>
                    <td className="py-3 px-4 font-bold text-blue-600">{p.poNo}</td>
                    <td className="py-3 px-4 text-slate-600">{p.invoiceNo}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">{p.vendorName}</td>
                    <td className="py-3 px-4 text-slate-700">{p.productType}</td>
                    <td className="py-3 px-4 text-slate-600">{p.purchaseDate}</td>
                    <td className="py-3 px-4 font-bold">{formatCurrency(p.amount)}</td>
                    <td className="py-3 px-4"><span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700">{p.paymentStatus}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

    </div>
  );
};
