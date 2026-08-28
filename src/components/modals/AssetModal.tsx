import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Asset } from '../../types';
import { useApp } from '../../context/AppContext';
import { DocUploader } from '../common/DocUploader';

interface AssetModalProps {
  isOpen: boolean;
  onClose: () => void;
  assetToEdit?: Asset | null;
}

export const AssetModal: React.FC<AssetModalProps> = ({ isOpen, onClose, assetToEdit }) => {
  const { addAsset, updateAsset, employees, masterData } = useApp();

  const [formData, setFormData] = useState<Partial<Asset>>({
    assetTag: '',
    employeeName: 'Unassigned',
    employeeId: 'N/A',
    assetType: 'Laptop',
    model: '',
    configuration: '',
    storage: '',
    ram: '',
    dop: new Date().toISOString().split('T')[0],
    warrantyExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000 * 3).toISOString().split('T')[0],
    remark: '',
    status: 'In Stock',
    cost: 50000,
    location: 'Chennai - HQ',
    department: 'IT Infrastructure'
  });

  useEffect(() => {
    if (assetToEdit) {
      setFormData(assetToEdit);
    } else {
      setFormData({
        assetTag: `URCTS-AST-${Math.floor(100 + Math.random() * 900)}`,
        employeeName: 'Unassigned',
        employeeId: 'N/A',
        assetType: masterData.assetTypes[0] || 'Laptop',
        model: '',
        configuration: '',
        storage: '',
        ram: '',
        dop: new Date().toISOString().split('T')[0],
        warrantyExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000 * 3).toISOString().split('T')[0],
        remark: '',
        status: 'In Stock',
        cost: 50000,
        location: masterData.locations[0] || 'Chennai - HQ',
        department: masterData.departments[0] || 'IT Infrastructure'
      });
    }
  }, [assetToEdit, isOpen, masterData]);

  const handleEmployeeSelect = (empId: string) => {
    if (empId === 'N/A') {
      setFormData(prev => ({
        ...prev,
        employeeId: 'N/A',
        employeeName: 'Unassigned',
        status: prev.status === 'Assigned' ? 'In Stock' : prev.status
      }));
    } else {
      const selected = employees.find(e => e.empId === empId || e.id === empId);
      if (selected) {
        setFormData(prev => ({
          ...prev,
          employeeId: selected.empId,
          employeeName: selected.name,
          department: selected.department,
          location: selected.location,
          status: 'Assigned'
        }));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.assetTag || !formData.model) {
      alert('Please fill in Asset Tag and Model.');
      return;
    }

    if (assetToEdit) {
      updateAsset(assetToEdit.id, formData);
    } else {
      addAsset(formData as Omit<Asset, 'id'>);
    }
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={assetToEdit ? 'Edit Hardware Asset' : 'Add New Hardware Asset'}
      subtitle="Fill in asset details, hardware specs, employee assignment & warranty documents."
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Asset Tag / Code *</label>
            <input
              type="text"
              required
              value={formData.assetTag}
              onChange={e => setFormData({ ...formData, assetTag: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
              placeholder="e.g. URCTS-LAP-012"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Asset Type *</label>
            <select
              value={formData.assetType}
              onChange={e => setFormData({ ...formData, assetType: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            >
              {masterData.assetTypes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Model Name *</label>
            <input
              type="text"
              required
              value={formData.model}
              onChange={e => setFormData({ ...formData, model: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Dell Latitude 5440"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Asset Status *</label>
            <select
              value={formData.status}
              onChange={e => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
            >
              {masterData.assetStatuses.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Assign to Employee</label>
            <select
              value={formData.employeeId}
              onChange={e => handleEmployeeSelect(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
            >
              <option value="N/A">-- Unassigned (In Stock) --</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.empId}>
                  {emp.name} ({emp.empId}) - {emp.department}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Department</label>
            <select
              value={formData.department}
              onChange={e => setFormData({ ...formData, department: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
            >
              {masterData.departments.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Configuration Specs</label>
            <input
              type="text"
              value={formData.configuration}
              onChange={e => setFormData({ ...formData, configuration: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Intel Core i7 13th Gen, 14 FHD IPS"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">RAM Capacity</label>
            <input
              type="text"
              value={formData.ram}
              onChange={e => setFormData({ ...formData, ram: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 16 GB DDR5"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Storage Spec</label>
            <input
              type="text"
              value={formData.storage}
              onChange={e => setFormData({ ...formData, storage: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 512 GB NVMe SSD"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Purchase Cost (₹)</label>
            <input
              type="number"
              value={formData.cost}
              onChange={e => setFormData({ ...formData, cost: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 font-semibold"
              placeholder="88500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Date of Purchase (DOP)</label>
            <input
              type="date"
              value={formData.dop}
              onChange={e => setFormData({ ...formData, dop: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Warranty Expiry Date</label>
            <input
              type="date"
              value={formData.warrantyExpiry}
              onChange={e => setFormData({ ...formData, warrantyExpiry: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Remarks / Location Note</label>
          <textarea
            rows={2}
            value={formData.remark}
            onChange={e => setFormData({ ...formData, remark: e.target.value })}
            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
            placeholder="Add remark or notes..."
          />
        </div>

        {/* Handover / Warranty Document Upload */}
        <DocUploader
          label="Warranty / Handover Document"
          docType="Warranty Certificate / Handover Form"
          existingDocName={formData.handoverDoc}
          existingDocData={formData.handoverDoc}
          onDocChange={doc => setFormData({ ...formData, handoverDoc: doc.fileData || doc.name })}
          onRemoveDoc={() => setFormData({ ...formData, handoverDoc: '' })}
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
            {assetToEdit ? 'Save Changes' : 'Add Hardware Asset'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
