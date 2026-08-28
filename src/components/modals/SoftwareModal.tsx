import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Software } from '../../types';
import { useApp } from '../../context/AppContext';
import { DocUploader } from '../common/DocUploader';

interface SoftwareModalProps {
  isOpen: boolean;
  onClose: () => void;
  softwareToEdit?: Software | null;
}

export const SoftwareModal: React.FC<SoftwareModalProps> = ({ isOpen, onClose, softwareToEdit }) => {
  const { addSoftware, updateSoftware, masterData } = useApp();

  const [formData, setFormData] = useState<Partial<Software>>({
    name: '',
    publisher: '',
    category: 'Productivity Suite',
    version: '2026',
    licenseType: 'Subscription',
    quantity: 10,
    assignedQty: 0,
    purchaseDate: new Date().toISOString().split('T')[0],
    expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    cost: 50000,
    status: 'Active'
  });

  useEffect(() => {
    if (softwareToEdit) {
      setFormData(softwareToEdit);
    } else {
      setFormData({
        name: '',
        publisher: '',
        category: masterData.softwareCategories[0] || 'Productivity Suite',
        version: '2026',
        licenseType: 'Subscription',
        quantity: 10,
        assignedQty: 0,
        purchaseDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        cost: 50000,
        status: 'Active'
      });
    }
  }, [softwareToEdit, isOpen, masterData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.publisher) {
      alert('Please fill in Software Name and Publisher.');
      return;
    }

    if (softwareToEdit) {
      updateSoftware(softwareToEdit.id, formData);
    } else {
      addSoftware(formData as Omit<Software, 'id'>);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={softwareToEdit ? 'Edit Software License' : 'Add New Software License'}
      subtitle="Manage enterprise software, license keys, expiration alerts & costs."
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Software Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
              placeholder="e.g. Microsoft 365 Business Premium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Publisher / Vendor *</label>
            <input
              type="text"
              required
              value={formData.publisher}
              onChange={e => setFormData({ ...formData, publisher: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Microsoft Corporation"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
            <select
              value={formData.category}
              onChange={e => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            >
              {masterData.softwareCategories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">License Type</label>
            <select
              value={formData.licenseType}
              onChange={e => setFormData({ ...formData, licenseType: e.target.value as any })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            >
              {masterData.licenseTypes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Version</label>
            <input
              type="text"
              value={formData.version}
              onChange={e => setFormData({ ...formData, version: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. v2026.1"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">License Status</label>
            <select
              value={formData.status}
              onChange={e => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            >
              <option value="Active">Active</option>
              <option value="Expiring">Expiring Soon</option>
              <option value="Critical">Critical (&lt;15 days)</option>
              <option value="Expired">Expired</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Total Purchased Seats</label>
            <input
              type="number"
              min={1}
              value={formData.quantity}
              onChange={e => setFormData({ ...formData, quantity: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Assigned Seats</label>
            <input
              type="number"
              min={0}
              value={formData.assignedQty}
              onChange={e => setFormData({ ...formData, assignedQty: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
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
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Expiry Date</label>
            <input
              type="date"
              value={formData.expiryDate}
              onChange={e => setFormData({ ...formData, expiryDate: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Total License Cost (₹)</label>
            <input
              type="number"
              value={formData.cost}
              onChange={e => setFormData({ ...formData, cost: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
              placeholder="450000"
            />
          </div>

        </div>

        {/* License Document Upload */}
        <DocUploader
          label="Software License Agreement Document"
          docType="Software License Agreement"
          existingDocName={formData.licenseDoc}
          existingDocData={formData.licenseDoc}
          onDocChange={doc => setFormData({ ...formData, licenseDoc: doc.fileData || doc.name })}
          onRemoveDoc={() => setFormData({ ...formData, licenseDoc: '' })}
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
            {softwareToEdit ? 'Save License Changes' : 'Add Software License'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
