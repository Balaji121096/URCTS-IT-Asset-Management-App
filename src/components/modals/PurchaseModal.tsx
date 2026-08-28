import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Purchase } from '../../types';
import { useApp } from '../../context/AppContext';
import { DocUploader } from '../common/DocUploader';

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchaseToEdit?: Purchase | null;
}

export const PurchaseModal: React.FC<PurchaseModalProps> = ({ isOpen, onClose, purchaseToEdit }) => {
  const { addPurchase, updatePurchase, vendors, masterData } = useApp();

  const [formData, setFormData] = useState<Partial<Purchase>>({
    poNo: '',
    invoiceNo: '',
    vendorId: vendors[0]?.id || '',
    vendorName: vendors[0]?.name || '',
    productType: 'Hardware',
    itemDetails: '',
    quantity: 1,
    purchaseDate: new Date().toISOString().split('T')[0],
    amount: 100000,
    paymentStatus: 'Pending',
    warranty: '1 Year Manufacturer Warranty',
    remark: '',
    documents: []
  });

  const [poDocName, setPoDocName] = useState('');
  const [poDocData, setPoDocData] = useState('');

  useEffect(() => {
    if (purchaseToEdit) {
      setFormData(purchaseToEdit);
      const poDoc = purchaseToEdit.documents.find(d => d.docType === 'PO Document');
      if (poDoc) {
        setPoDocName(poDoc.name);
        setPoDocData(poDoc.fileData || '');
      }
    } else {
      setFormData({
        poNo: `PO-URCTS-2026-${Math.floor(100 + Math.random() * 900)}`,
        invoiceNo: `INV-VND-${Math.floor(10000 + Math.random() * 90000)}`,
        vendorId: vendors[0]?.id || '',
        vendorName: vendors[0]?.name || '',
        productType: masterData.productTypes[0] as any || 'Hardware',
        itemDetails: '',
        quantity: 5,
        purchaseDate: new Date().toISOString().split('T')[0],
        amount: 250000,
        paymentStatus: 'Paid',
        warranty: '3 Years Warranty',
        remark: '',
        documents: []
      });
      setPoDocName('');
      setPoDocData('');
    }
  }, [purchaseToEdit, isOpen, vendors, masterData]);

  const handleVendorSelect = (vendorId: string) => {
    const v = vendors.find(item => item.id === vendorId);
    if (v) {
      setFormData(prev => ({
        ...prev,
        vendorId: v.id,
        vendorName: v.name
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.poNo || !formData.itemDetails || !formData.vendorName) {
      alert('Please fill in PO Number, Vendor, and Item Details.');
      return;
    }

    const docs = [...(formData.documents || [])];
    if (poDocName) {
      const existingIdx = docs.findIndex(d => d.docType === 'PO Document');
      const poDocItem = {
        id: `pd-${Date.now()}`,
        docType: 'PO Document' as const,
        name: poDocName,
        uploadDate: new Date().toISOString().split('T')[0],
        fileData: poDocData
      };
      if (existingIdx >= 0) {
        docs[existingIdx] = poDocItem;
      } else {
        docs.push(poDocItem);
      }
    }

    const finalData = { ...formData, documents: docs };

    if (purchaseToEdit) {
      updatePurchase(purchaseToEdit.id, finalData);
    } else {
      addPurchase(finalData as Omit<Purchase, 'id'>);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={purchaseToEdit ? 'Edit Purchase Order' : 'Add New Purchase Order'}
      subtitle="Log procurement transactions, attached invoices, PO documents & payment tracking."
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">PO Number *</label>
            <input
              type="text"
              required
              value={formData.poNo}
              onChange={e => setFormData({ ...formData, poNo: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
              placeholder="PO-URCTS-2026-101"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Invoice Number</label>
            <input
              type="text"
              value={formData.invoiceNo}
              onChange={e => setFormData({ ...formData, invoiceNo: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="INV-DELL-9901"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Vendor Partner *</label>
            <select
              value={formData.vendorId}
              onChange={e => handleVendorSelect(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            >
              {vendors.map(v => (
                <option key={v.id} value={v.id}>{v.name} ({v.code})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Product Category</label>
            <select
              value={formData.productType}
              onChange={e => setFormData({ ...formData, productType: e.target.value as any })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            >
              {masterData.productTypes.map(pt => (
                <option key={pt} value={pt}>{pt}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Purchased Item Details *</label>
            <input
              type="text"
              required
              value={formData.itemDetails}
              onChange={e => setFormData({ ...formData, itemDetails: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 5x Dell Latitude 5440 Laptops + 5x Monitors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Quantity</label>
            <input
              type="number"
              min={1}
              value={formData.quantity}
              onChange={e => setFormData({ ...formData, quantity: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Total Purchase Amount (₹) *</label>
            <input
              type="number"
              required
              value={formData.amount}
              onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Purchase Date</label>
            <input
              type="date"
              value={formData.purchaseDate}
              onChange={e => setFormData({ ...formData, purchaseDate: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Payment Status *</label>
            <select
              value={formData.paymentStatus}
              onChange={e => setFormData({ ...formData, paymentStatus: e.target.value as any })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            >
              {masterData.paymentStatuses.map(ps => (
                <option key={ps} value={ps}>{ps}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Warranty Period Terms</label>
            <input
              type="text"
              value={formData.warranty}
              onChange={e => setFormData({ ...formData, warranty: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 3 Years Onsite ProSupport"
            />
          </div>

        </div>

        {/* PO & Invoice Document Upload */}
        <DocUploader
          label="Purchase Order / Invoice Document"
          docType="PO Document / Invoice"
          existingDocName={poDocName}
          existingDocData={poDocData}
          onDocChange={doc => {
            setPoDocName(doc.name);
            setPoDocData(doc.fileData || '');
          }}
          onRemoveDoc={() => {
            setPoDocName('');
            setPoDocData('');
          }}
        />

        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20"
          >
            {purchaseToEdit ? 'Save Purchase Record' : 'Add Purchase Order'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
