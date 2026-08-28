import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  User, Asset, Software, Employee, Vendor, Purchase, ActivityLog,
  MasterData, DocumentRule, CompanySettings, UserRole
} from '../types';
import {
  initialUsers, initialAssets, initialSoftware, initialEmployees,
  initialVendors, initialPurchases, initialActivityLogs, initialMasterData,
  initialDocumentRules, initialCompanySettings
} from '../utils/seedData';

interface AppContextType {
  // Navigation & Session State
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  navigateTo: (tab: string, filter?: { type?: string; value?: string }) => void;
  navigationFilter: { type?: string; value?: string } | null;
  setNavigationFilter: (filter: { type?: string; value?: string } | null) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Primary Data Entities
  users: User[];
  assets: Asset[];
  software: Software[];
  employees: Employee[];
  vendors: Vendor[];
  purchases: Purchase[];
  activityLogs: ActivityLog[];
  masterData: MasterData;
  documentRules: DocumentRule[];
  companySettings: CompanySettings;

  // CRUD Operations
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;

  addAsset: (asset: Omit<Asset, 'id'>) => void;
  updateAsset: (id: string, asset: Partial<Asset>) => void;
  deleteAsset: (id: string) => void;

  addSoftware: (sw: Omit<Software, 'id'>) => void;
  updateSoftware: (id: string, sw: Partial<Software>) => void;
  deleteSoftware: (id: string) => void;

  addEmployee: (emp: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, emp: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;

  addVendor: (vendor: Omit<Vendor, 'id'>) => void;
  updateVendor: (id: string, vendor: Partial<Vendor>) => void;
  deleteVendor: (id: string) => void;
  addVendorDoc: (vendorId: string, doc: { docType: string; name: string; fileData?: string; fileSize?: string }) => void;
  deleteVendorDoc: (vendorId: string, docId: string) => void;

  addPurchase: (purchase: Omit<Purchase, 'id'>) => void;
  updatePurchase: (id: string, purchase: Partial<Purchase>) => void;
  deletePurchase: (id: string) => void;

  addMasterItem: (category: keyof MasterData, item: string) => void;
  removeMasterItem: (category: keyof MasterData, item: string) => void;

  updateDocumentRule: (id: string, rule: Partial<DocumentRule>) => void;
  updateCompanySettings: (settings: Partial<CompanySettings>) => void;

  logActivity: (entityId: string, entityName: string, activityType: any, details: string) => void;
  resetToInitialData: () => void;
  importSystemData: (jsonData: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const getStored = <T,>(key: string, initial: T): T => {
  try {
    const saved = localStorage.getItem(`urcts_${key}`);
    return saved ? JSON.parse(saved) : initial;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage:`, e);
    return initial;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => getStored('currentUser', initialUsers[0]));
  const [users, setUsers] = useState<User[]>(() => getStored('users', initialUsers));
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [navigationFilter, setNavigationFilter] = useState<{ type?: string; value?: string } | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getStored('theme', 'light'));

  const [assets, setAssets] = useState<Asset[]>(() => getStored('assets', initialAssets));
  const [software, setSoftware] = useState<Software[]>(() => getStored('software', initialSoftware));
  const [employees, setEmployees] = useState<Employee[]>(() => getStored('employees', initialEmployees));
  const [vendors, setVendors] = useState<Vendor[]>(() => getStored('vendors', initialVendors));
  const [purchases, setPurchases] = useState<Purchase[]>(() => getStored('purchases', initialPurchases));
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => getStored('activityLogs', initialActivityLogs));
  const [masterData, setMasterData] = useState<MasterData>(() => getStored('masterData', initialMasterData));
  const [documentRules, setDocumentRules] = useState<DocumentRule[]>(() => getStored('documentRules', initialDocumentRules));
  const [companySettings, setCompanySettings] = useState<CompanySettings>(() => getStored('companySettings', initialCompanySettings));

  // Sync to localStorage
  useEffect(() => { localStorage.setItem('urcts_currentUser', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('urcts_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('urcts_theme', JSON.stringify(theme)); }, [theme]);
  useEffect(() => { localStorage.setItem('urcts_assets', JSON.stringify(assets)); }, [assets]);
  useEffect(() => { localStorage.setItem('urcts_software', JSON.stringify(software)); }, [software]);
  useEffect(() => { localStorage.setItem('urcts_employees', JSON.stringify(employees)); }, [employees]);
  useEffect(() => { localStorage.setItem('urcts_vendors', JSON.stringify(vendors)); }, [vendors]);
  useEffect(() => { localStorage.setItem('urcts_purchases', JSON.stringify(purchases)); }, [purchases]);
  useEffect(() => { localStorage.setItem('urcts_activityLogs', JSON.stringify(activityLogs)); }, [activityLogs]);
  useEffect(() => { localStorage.setItem('urcts_masterData', JSON.stringify(masterData)); }, [masterData]);
  useEffect(() => { localStorage.setItem('urcts_documentRules', JSON.stringify(documentRules)); }, [documentRules]);
  useEffect(() => { localStorage.setItem('urcts_companySettings', JSON.stringify(companySettings)); }, [companySettings]);

  // Sync dark mode class on document HTML root
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const navigateTo = (tab: string, filter?: { type?: string; value?: string }) => {
    setActiveTab(tab);
    setNavigationFilter(filter || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logActivity = (entityId: string, entityName: string, activityType: any, details: string) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      entityId,
      entityName,
      activityType,
      performedBy: currentUser ? currentUser.name : 'System Admin',
      performedRole: currentUser ? currentUser.role : 'Super Admin',
      details
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // User CRUD
  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = { ...userData, id: `usr-${Date.now()}` };
    setUsers(prev => [newUser, ...prev]);
    logActivity(newUser.id, newUser.name, 'Created', `Added new user ${newUser.name} with role ${newUser.role}`);
  };

  const updateUser = (id: string, updated: Partial<User>) => {
    setUsers(prev => prev.map(u => (u.id === id ? { ...u, ...updated } : u)));
    logActivity(id, updated.name || 'User Profile', 'Updated', `Updated user details for ${updated.name || id}`);
  };

  const deleteUser = (id: string) => {
    const target = users.find(u => u.id === id);
    setUsers(prev => prev.filter(u => u.id !== id));
    if (target) {
      logActivity(id, target.name, 'Deleted', `Deleted user account ${target.name}`);
    }
  };

  // Asset CRUD
  const addAsset = (assetData: Omit<Asset, 'id'>) => {
    const newAsset: Asset = { ...assetData, id: `ast-${Date.now()}` };
    setAssets(prev => [newAsset, ...prev]);
    logActivity(newAsset.id, `${newAsset.assetTag} (${newAsset.model})`, 'Created', `Created hardware asset ${newAsset.assetTag} - ${newAsset.model}`);
  };

  const updateAsset = (id: string, updated: Partial<Asset>) => {
    setAssets(prev => prev.map(a => (a.id === id ? { ...a, ...updated } : a)));
    logActivity(id, updated.assetTag || id, 'Updated', `Updated hardware asset details for ${updated.assetTag || id}`);
  };

  const deleteAsset = (id: string) => {
    const target = assets.find(a => a.id === id);
    setAssets(prev => prev.filter(a => a.id !== id));
    if (target) {
      logActivity(id, target.assetTag, 'Deleted', `Deleted asset ${target.assetTag} - ${target.model}`);
    }
  };

  // Software CRUD
  const addSoftware = (swData: Omit<Software, 'id'>) => {
    const newSw: Software = { ...swData, id: `sw-${Date.now()}` };
    setSoftware(prev => [newSw, ...prev]);
    logActivity(newSw.id, newSw.name, 'Created', `Added software license ${newSw.name} (${newSw.version})`);
  };

  const updateSoftware = (id: string, updated: Partial<Software>) => {
    setSoftware(prev => prev.map(s => (s.id === id ? { ...s, ...updated } : s)));
    logActivity(id, updated.name || id, 'Updated', `Updated software license info`);
  };

  const deleteSoftware = (id: string) => {
    const target = software.find(s => s.id === id);
    setSoftware(prev => prev.filter(s => s.id !== id));
    if (target) {
      logActivity(id, target.name, 'Deleted', `Deleted software license ${target.name}`);
    }
  };

  // Employee CRUD
  const addEmployee = (empData: Omit<Employee, 'id'>) => {
    const newEmp: Employee = { ...empData, id: `emp-${Date.now()}` };
    setEmployees(prev => [newEmp, ...prev]);
    logActivity(newEmp.id, newEmp.name, 'Created', `Onboarded new employee ${newEmp.name} (${newEmp.empId})`);
  };

  const updateEmployee = (id: string, updated: Partial<Employee>) => {
    setEmployees(prev => prev.map(e => (e.id === id ? { ...e, ...updated } : e)));
    logActivity(id, updated.name || id, 'Updated', `Updated employee record for ${updated.name || id}`);
  };

  const deleteEmployee = (id: string) => {
    const target = employees.find(e => e.id === id);
    setEmployees(prev => prev.filter(e => e.id !== id));
    if (target) {
      logActivity(id, target.name, 'Deleted', `Removed employee ${target.name} (${target.empId})`);
    }
  };

  // Vendor CRUD
  const addVendor = (vData: Omit<Vendor, 'id'>) => {
    const newV: Vendor = { ...vData, id: `vnd-${Date.now()}` };
    setVendors(prev => [newV, ...prev]);
    logActivity(newV.id, newV.name, 'Created', `Added new vendor ${newV.name} (${newV.code})`);
  };

  const updateVendor = (id: string, updated: Partial<Vendor>) => {
    setVendors(prev => prev.map(v => (v.id === id ? { ...v, ...updated } : v)));
    logActivity(id, updated.name || id, 'Updated', `Updated vendor info for ${updated.name || id}`);
  };

  const deleteVendor = (id: string) => {
    const target = vendors.find(v => v.id === id);
    setVendors(prev => prev.filter(v => v.id !== id));
    if (target) {
      logActivity(id, target.name, 'Deleted', `Deleted vendor ${target.name}`);
    }
  };

  const addVendorDoc = (vendorId: string, doc: { docType: string; name: string; fileData?: string; fileSize?: string }) => {
    const newDoc = {
      id: `vd-${Date.now()}`,
      docType: doc.docType,
      name: doc.name,
      uploadDate: new Date().toISOString().split('T')[0],
      fileData: doc.fileData,
      fileSize: doc.fileSize || '1.0 MB'
    };
    setVendors(prev => prev.map(v => (v.id === vendorId ? { ...v, documents: [...v.documents, newDoc] } : v)));
    logActivity(vendorId, doc.name, 'Updated', `Uploaded vendor document ${doc.docType} (${doc.name})`);
  };

  const deleteVendorDoc = (vendorId: string, docId: string) => {
    setVendors(prev => prev.map(v => (v.id === vendorId ? { ...v, documents: v.documents.filter(d => d.id !== docId) } : v)));
  };

  // Purchase CRUD
  const addPurchase = (pData: Omit<Purchase, 'id'>) => {
    const newP: Purchase = { ...pData, id: `pch-${Date.now()}` };
    setPurchases(prev => [newP, ...prev]);
    logActivity(newP.id, newP.poNo, 'Purchase', `Created Purchase Order ${newP.poNo} for vendor ${newP.vendorName}`);
  };

  const updatePurchase = (id: string, updated: Partial<Purchase>) => {
    setPurchases(prev => prev.map(p => (p.id === id ? { ...p, ...updated } : p)));
    logActivity(id, updated.poNo || id, 'Updated', `Updated Purchase Order details`);
  };

  const deletePurchase = (id: string) => {
    const target = purchases.find(p => p.id === id);
    setPurchases(prev => prev.filter(p => p.id !== id));
    if (target) {
      logActivity(id, target.poNo, 'Deleted', `Deleted Purchase Order ${target.poNo}`);
    }
  };

  // Master Data CRUD
  const addMasterItem = (category: keyof MasterData, item: string) => {
    if (!item.trim()) return;
    setMasterData(prev => ({
      ...prev,
      [category]: [...(prev[category] || []), item.trim()]
    }));
    logActivity('master', String(category), 'Updated', `Added master data option '${item}' to ${String(category)}`);
  };

  const removeMasterItem = (category: keyof MasterData, item: string) => {
    setMasterData(prev => ({
      ...prev,
      [category]: (prev[category] || []).filter(i => i !== item)
    }));
    logActivity('master', String(category), 'Updated', `Removed master data option '${item}' from ${String(category)}`);
  };

  const updateDocumentRule = (id: string, updated: Partial<DocumentRule>) => {
    setDocumentRules(prev => prev.map(r => (r.id === id ? { ...r, ...updated } : r)));
  };

  const updateCompanySettings = (updated: Partial<CompanySettings>) => {
    setCompanySettings(prev => ({ ...prev, ...updated }));
    logActivity('company', 'URCTS PVT LTD', 'Updated', `Updated company profile settings`);
  };

  const resetToInitialData = () => {
    setUsers(initialUsers);
    setAssets(initialAssets);
    setSoftware(initialSoftware);
    setEmployees(initialEmployees);
    setVendors(initialVendors);
    setPurchases(initialPurchases);
    setActivityLogs(initialActivityLogs);
    setMasterData(initialMasterData);
    setDocumentRules(initialDocumentRules);
    setCompanySettings(initialCompanySettings);
    setCurrentUser(initialUsers[0]);
    localStorage.clear();
    alert('System state has been reset to original URCTS PVT LTD demo data.');
  };

  const importSystemData = (jsonData: string): boolean => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.assets) setAssets(parsed.assets);
      if (parsed.software) setSoftware(parsed.software);
      if (parsed.employees) setEmployees(parsed.employees);
      if (parsed.vendors) setVendors(parsed.vendors);
      if (parsed.purchases) setPurchases(parsed.purchases);
      if (parsed.users) setUsers(parsed.users);
      if (parsed.masterData) setMasterData(parsed.masterData);
      logActivity('system', 'System Data', 'Updated', 'Imported full application JSON data store');
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  };

  return (
    <AppContext.Provider value={{
      currentUser, setCurrentUser,
      activeTab, setActiveTab,
      navigateTo, navigationFilter, setNavigationFilter,
      theme, toggleTheme,
      users, assets, software, employees, vendors, purchases,
      activityLogs, masterData, documentRules, companySettings,
      addUser, updateUser, deleteUser,
      addAsset, updateAsset, deleteAsset,
      addSoftware, updateSoftware, deleteSoftware,
      addEmployee, updateEmployee, deleteEmployee,
      addVendor, updateVendor, deleteVendor, addVendorDoc, deleteVendorDoc,
      addPurchase, updatePurchase, deletePurchase,
      addMasterItem, removeMasterItem,
      updateDocumentRule, updateCompanySettings,
      logActivity, resetToInitialData, importSystemData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
