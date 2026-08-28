import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserModal } from '../modals/UserModal';
import type { User, MasterData } from '../../types';
import {
  User as UserIcon, Lock, Users, Building, Database, FileCheck,
  Shield, Moon, Sun, Plus, Trash2, Edit3, ArrowLeft, Download, RotateCcw
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const {
    currentUser, setCurrentUser, users, deleteUser,
    companySettings, updateCompanySettings,
    masterData, addMasterItem, removeMasterItem,
    documentRules, updateDocumentRule,
    theme, toggleTheme,
    resetToInitialData, importSystemData, navigateTo
  } = useApp();

  const [activeSection, setActiveSection] = useState<'profile' | 'password' | 'users' | 'company' | 'master' | 'documents' | 'access' | 'theme'>('profile');

  // Profile Form
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profileEmail, setProfileEmail] = useState(currentUser?.email || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [profileDept, setProfileDept] = useState(currentUser?.department || '');

  // Password Form
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  // User Modal
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Master Data Add Item state
  const [masterCategory, setMasterCategory] = useState<keyof MasterData>('assetTypes');
  const [newMasterItem, setNewMasterItem] = useState('');

  const isSuperAdmin = currentUser?.role === 'Super Admin';

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        name: profileName,
        email: profileEmail,
        phone: profilePhone,
        department: profileDept
      });
      alert('Profile updated successfully!');
    }
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      alert('New password and confirm password do not match!');
      return;
    }
    alert('Password updated successfully!');
    setOldPass(''); setNewPass(''); setConfirmPass('');
  };

  const handleAddMaster = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMasterItem.trim()) {
      addMasterItem(masterCategory, newMasterItem.trim());
      setNewMasterItem('');
    }
  };

  const handleExportDataJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(localStorage.getItem('urcts_assets') ? JSON.stringify({
      assets: JSON.parse(localStorage.getItem('urcts_assets') || '[]'),
      software: JSON.parse(localStorage.getItem('urcts_software') || '[]'),
      employees: JSON.parse(localStorage.getItem('urcts_employees') || '[]'),
      vendors: JSON.parse(localStorage.getItem('urcts_vendors') || '[]'),
      purchases: JSON.parse(localStorage.getItem('urcts_purchases') || '[]'),
      users: JSON.parse(localStorage.getItem('urcts_users') || '[]'),
      masterData: JSON.parse(localStorage.getItem('urcts_masterData') || '{}')
    }, null, 2) : '{}');
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `URCTS_Full_Database_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => navigateTo('dashboard')}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">System Settings & Configuration</h2>
          <p className="text-xs text-slate-500">Manage user access roles, master data dropdowns, company credentials, and theme settings.</p>
        </div>
      </div>

      {/* Main Settings Section Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Sidebar Submenu */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-3 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1 h-fit">
          
          <button
            onClick={() => setActiveSection('profile')}
            className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeSection === 'profile' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <UserIcon className="w-4 h-4" />
            <span>My Profile</span>
          </button>

          <button
            onClick={() => setActiveSection('password')}
            className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeSection === 'password' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Change Password</span>
          </button>

          <button
            onClick={() => setActiveSection('users')}
            className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeSection === 'users' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>User Management (RBAC)</span>
          </button>

          <button
            onClick={() => setActiveSection('company')}
            className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeSection === 'company' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Company Settings</span>
          </button>

          <button
            onClick={() => setActiveSection('master')}
            className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeSection === 'master' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Master Data Manager</span>
          </button>

          <button
            onClick={() => setActiveSection('documents')}
            className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeSection === 'documents' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span>Document Settings</span>
          </button>

          <button
            onClick={() => setActiveSection('access')}
            className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeSection === 'access' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Your Access Level</span>
          </button>

          <button
            onClick={() => setActiveSection('theme')}
            className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
              activeSection === 'theme' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Sun className="w-4 h-4" />
            <span>Theme & Backup</span>
          </button>

        </div>

        {/* Right Content View */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
          
          {/* SECTION 1: MY PROFILE */}
          {activeSection === 'profile' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
                My User Profile
              </h3>
              <form onSubmit={handleProfileSave} className="space-y-4 max-w-lg text-xs">
                <div className="flex items-center space-x-4">
                  <img
                    src={currentUser?.avatar}
                    alt={currentUser?.name}
                    className="w-16 h-16 rounded-2xl object-cover ring-4 ring-blue-500/20"
                  />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">{currentUser?.name}</p>
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      Role: {currentUser?.role}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1">Joined: {currentUser?.doj}</p>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={e => setProfileName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={profileEmail}
                    onChange={e => setProfileEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={profilePhone}
                    onChange={e => setProfilePhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Department</label>
                  <input
                    type="text"
                    value={profileDept}
                    onChange={e => setProfileDept(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-medium text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md text-xs"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>
          )}

          {/* SECTION 2: CHANGE PASSWORD */}
          {activeSection === 'password' && (
            <div className="space-y-4 max-w-md">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
                Change Password
              </h3>
              <form onSubmit={handlePasswordSave} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Old Password</label>
                  <input
                    type="password"
                    required
                    value={oldPass}
                    onChange={e => setOldPass(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPass}
                    onChange={e => setNewPass(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPass}
                    onChange={e => setConfirmPass(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md text-xs"
                >
                  Update Password
                </button>
              </form>
            </div>
          )}

          {/* SECTION 3: USER MANAGEMENT (RBAC) */}
          {activeSection === 'users' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">User Management & Role Access</h3>
                  <p className="text-xs text-slate-500">Configure system users and RBAC credentials (Super Admin, Admin, Manager, HR, Viewer).</p>
                </div>
                {isSuperAdmin && (
                  <button
                    onClick={() => { setEditingUser(null); setIsUserModalOpen(true); }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create User</span>
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase font-semibold border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="py-2.5 px-3">User</th>
                      <th className="py-2.5 px-3">Username</th>
                      <th className="py-2.5 px-3">Role</th>
                      <th className="py-2.5 px-3">Department</th>
                      <th className="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {users.map(u => (
                      <tr key={u.id}>
                        <td className="py-3 px-3">
                          <div className="flex items-center space-x-2.5">
                            <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full object-cover" />
                            <div>
                              <p className="font-bold text-slate-800 dark:text-slate-200">{u.name}</p>
                              <p className="text-[10px] text-slate-400">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono font-semibold text-slate-700 dark:text-slate-300">{u.username}</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-600 dark:text-slate-400">{u.department}</td>
                        <td className="py-3 px-3 text-right space-x-1">
                          <button
                            onClick={() => { setEditingUser(u); setIsUserModalOpen(true); }}
                            className="p-1 text-slate-600 hover:text-blue-600"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          {isSuperAdmin && u.id !== currentUser?.id && (
                            <button
                              onClick={() => {
                                if (confirm(`Delete user ${u.name}?`)) deleteUser(u.id);
                              }}
                              className="p-1 text-slate-400 hover:text-rose-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 4: COMPANY SETTINGS */}
          {activeSection === 'company' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
                Company Profile & Tax Credentials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={companySettings.name}
                    onChange={e => updateCompanySettings({ name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">GST Number</label>
                  <input
                    type="text"
                    value={companySettings.gstNo}
                    onChange={e => updateCompanySettings({ gstNo: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-mono font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">PAN Card Number</label>
                  <input
                    type="text"
                    value={companySettings.panNo}
                    onChange={e => updateCompanySettings({ panNo: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-mono font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Official Support Email</label>
                  <input
                    type="email"
                    value={companySettings.email}
                    onChange={e => updateCompanySettings({ email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-medium"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Registered Address</label>
                  <textarea
                    rows={2}
                    value={companySettings.address}
                    onChange={e => updateCompanySettings({ address: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-medium"
                  />
                </div>
              </div>

              {/* Company Legal Documents */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Company Legal Documents</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {companySettings.documents.map(d => (
                    <div key={d.id} className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{d.docType}</p>
                        <p className="text-[10px] text-slate-400">{d.name} • {d.uploadDate}</p>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Verified</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 5: MASTER DATA MANAGER */}
          {activeSection === 'master' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
                Master Data Dropdown Manager
              </h3>

              {/* Add New Master Option Form */}
              <form onSubmit={handleAddMaster} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-3">
                <select
                  value={masterCategory}
                  onChange={e => setMasterCategory(e.target.value as keyof MasterData)}
                  className="w-full sm:w-60 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-bold"
                >
                  <option value="assetTypes">Asset Types</option>
                  <option value="assetStatuses">Asset Statuses</option>
                  <option value="departments">Departments</option>
                  <option value="designations">Designations</option>
                  <option value="locations">Locations</option>
                  <option value="softwareCategories">Software Categories</option>
                  <option value="licenseTypes">License Types</option>
                  <option value="paymentStatuses">Payment Statuses</option>
                  <option value="productTypes">Product Types</option>
                  <option value="employeeStatuses">Employee Statuses</option>
                  <option value="vendorStatuses">Vendor Statuses</option>
                </select>

                <input
                  type="text"
                  required
                  value={newMasterItem}
                  onChange={e => setNewMasterItem(e.target.value)}
                  placeholder="Enter new dropdown value..."
                  className="w-full sm:flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl font-medium"
                />

                <button
                  type="submit"
                  className="w-full sm:w-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center space-x-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Option</span>
                </button>
              </form>

              {/* List of current values in selected category */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[11px]">
                  Current Options in {String(masterCategory)} ({masterData[masterCategory]?.length || 0})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(masterData[masterCategory] || []).map(item => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold flex items-center space-x-2"
                    >
                      <span>{item}</span>
                      <button
                        onClick={() => removeMasterItem(masterCategory, item)}
                        className="text-slate-400 hover:text-rose-600"
                        title="Remove Option"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* SECTION 6: DOCUMENT RULES */}
          {activeSection === 'documents' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
                Document Settings & Type Rules
              </h3>

              <div className="space-y-3">
                {documentRules.map(rule => (
                  <div key={rule.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-100">{rule.docType}</p>
                      <p className="text-[11px] text-slate-500">Used in: {rule.usedIn.join(', ')} • Allowed: {rule.allowedFormats.join(', ')}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Max {rule.maxMB} MB</span>
                      <button
                        onClick={() => updateDocumentRule(rule.id, { isMandatory: !rule.isMandatory })}
                        className={`px-3 py-1 rounded-lg font-bold text-[11px] ${
                          rule.isMandatory ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {rule.isMandatory ? 'Mandatory' : 'Optional'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 7: ACCESS LEVEL MATRIX */}
          {activeSection === 'access' && (
            <div className="space-y-4 text-xs">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
                Your Access Level & Role Capabilities
              </h3>

              <div className="p-4 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-200 dark:border-blue-800">
                <p className="text-xs font-bold text-blue-900 dark:text-blue-200">
                  Current Active Role: <span className="underline">{currentUser?.role}</span>
                </p>
                <p className="text-[11px] text-blue-700 dark:text-blue-300 mt-0.5">
                  Logged in as {currentUser?.name} ({currentUser?.email})
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Role Capability Matrix</h4>
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-slate-100 dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-300">
                      <tr>
                        <th className="p-2.5">Role</th>
                        <th className="p-2.5">Permissions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      <tr>
                        <td className="p-2.5 font-bold text-blue-600">Super Admin</td>
                        <td className="p-2.5 text-slate-600">Full system CRUD access + User Account Management & Password Resets</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-teal-600">Admin</td>
                        <td className="p-2.5 text-slate-600">Full CRUD operations on Assets, Software, Employees, Vendors, Purchases</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-purple-600">Manager</td>
                        <td className="p-2.5 text-slate-600">View all modules, edit Assets and Software records</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-amber-600">HR</td>
                        <td className="p-2.5 text-slate-600">Employee directory management + hardware asset assign/unassign</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-slate-600">Viewer</td>
                        <td className="p-2.5 text-slate-600">Read-only view access across Dashboard and Reports</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* SECTION 8: THEME & BACKUP */}
          {activeSection === 'theme' && (
            <div className="space-y-6 text-xs">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 pb-2 border-b border-slate-100 dark:border-slate-800">
                Appearance & System Data Backup
              </h3>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">Theme Mode</p>
                  <p className="text-slate-500">Currently using {theme === 'light' ? 'Light' : 'Dark'} mode.</p>
                </div>
                <button
                  onClick={toggleTheme}
                  className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl flex items-center space-x-2"
                >
                  {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-300" />}
                  <span>Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode</span>
                </button>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100 text-sm">Data Backup & Export</p>
                  <p className="text-slate-500">Export complete URCTS application database as JSON for backup.</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleExportDataJson}
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download JSON Backup</span>
                  </button>

                  <button
                    onClick={resetToInitialData}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center space-x-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset to Seed Data</span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* User Modal */}
      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        userToEdit={editingUser}
      />

    </div>
  );
};
