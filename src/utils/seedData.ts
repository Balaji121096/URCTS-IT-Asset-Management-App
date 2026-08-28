import type { Asset, Software, Employee, Vendor, Purchase, ActivityLog, User, MasterData, DocumentRule, CompanySettings } from '../types';

export const initialCompanySettings: CompanySettings = {
  name: 'URCTS PVT LTD',
  address: '142, IT Park Expressway, OMR Road, Guindy, Chennai, Tamil Nadu 600032',
  gstNo: '33AAACU1234F1Z9',
  panNo: 'AAACU1234F',
  email: 'admin@urcts.com',
  phone: '+91 44 4567 8900',
  website: 'www.urcts.com',
  logoUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=150&q=80',
  documents: [
    { id: 'cd-1', docType: 'GST Certificate', name: 'URCTS_GST_Registration.pdf', uploadDate: '2026-01-15', fileSize: '1.2 MB' },
    { id: 'cd-2', docType: 'MSME Certificate', name: 'URCTS_MSME_Udhyam.pdf', uploadDate: '2026-02-10', fileSize: '850 KB' },
    { id: 'cd-3', docType: 'Company Registration', name: 'Incorporation_Certificate_URCTS.pdf', uploadDate: '2025-11-20', fileSize: '2.4 MB' },
    { id: 'cd-4', docType: 'PAN Card', name: 'URCTS_PAN_Copy.pdf', uploadDate: '2025-11-22', fileSize: '420 KB' },
  ]
};

export const initialUsers: User[] = [
  {
    id: 'usr-1',
    username: 'superadmin',
    password: 'urcts2026',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@urcts.com',
    phone: '+91 98765 43210',
    role: 'Super Admin',
    department: 'IT Infrastructure',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    doj: '2021-04-15'
  },
  {
    id: 'usr-2',
    username: 'admin_user',
    password: 'urcts2026',
    name: 'Priya Sharma',
    email: 'priya.s@urcts.com',
    phone: '+91 98123 45678',
    role: 'Admin',
    department: 'IT Support',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    doj: '2022-08-01'
  },
  {
    id: 'usr-3',
    username: 'manager_it',
    password: 'urcts2026',
    name: 'Karthik Raja',
    email: 'karthik.r@urcts.com',
    phone: '+91 97654 32109',
    role: 'Manager',
    department: 'Software Engineering',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    doj: '2023-01-10'
  },
  {
    id: 'usr-4',
    username: 'hr_lead',
    password: 'urcts2026',
    name: 'Anitha Sundaram',
    email: 'anitha.s@urcts.com',
    phone: '+91 96543 21098',
    role: 'HR',
    department: 'Human Resources',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
    doj: '2023-05-15'
  },
  {
    id: 'usr-5',
    username: 'viewer_auditor',
    password: 'urcts2026',
    name: 'Venkatesh Iyer',
    email: 'venkatesh.i@urcts.com',
    phone: '+91 95432 10987',
    role: 'Viewer',
    department: 'Finance & Audit',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    doj: '2024-02-01'
  }
];

export const initialMasterData: MasterData = {
  assetTypes: ['Laptop', 'Monitor', 'Desktop', 'Keyboard', 'Mouse', 'Server', 'UPS', 'Printer', 'Networking Switch'],
  assetStatuses: ['In Stock', 'Assigned', 'Repair', 'Scrap'],
  departments: ['IT Infrastructure', 'Software Engineering', 'Human Resources', 'Finance & Accounts', 'Operations', 'Quality Assurance', 'Design & UX', 'Sales & Marketing'],
  designations: ['Engineering Manager', 'Senior Developer', 'System Administrator', 'HR Executive', 'Financial Analyst', 'QA Lead', 'UI/UX Designer', 'DevOps Engineer'],
  locations: ['Chennai - HQ', 'Chennai - OMR Branch', 'Bangalore - Tech Park', 'Hyderabad - Cybercity', 'Remote'],
  softwareCategories: ['Operating System', 'Productivity Suite', 'Security & Antivirus', 'Developer Tools', 'Design & Motion', 'Cloud & DevOps', 'Communication'],
  licenseTypes: ['Perpetual', 'Subscription', 'Volume', 'OEM'],
  paymentStatuses: ['Pending', 'Partial', 'Paid', 'Overdue'],
  productTypes: ['Hardware', 'Software', 'Other'],
  employeeStatuses: ['Active', 'Inactive', 'On Leave'],
  vendorStatuses: ['Active', 'Inactive', 'Blacklisted'],
  activityTypes: ['Created', 'Updated', 'Deleted', 'Assigned', 'Unassigned', 'Maintenance', 'Expiry', 'Purchase']
};

export const initialDocumentRules: DocumentRule[] = [
  { id: 'dr-1', docType: 'GST Certificate', usedIn: ['Company Settings', 'Vendor'], maxMB: 5, allowedFormats: ['.pdf', '.jpg', '.png'], isMandatory: true },
  { id: 'dr-2', docType: 'MSME Certificate', usedIn: ['Company Settings', 'Vendor'], maxMB: 5, allowedFormats: ['.pdf', '.jpg', '.png'], isMandatory: false },
  { id: 'dr-3', docType: 'PAN Card', usedIn: ['Company Settings', 'Vendor'], maxMB: 2, allowedFormats: ['.pdf', '.jpg', '.png'], isMandatory: true },
  { id: 'dr-4', docType: 'Vendor Agreement', usedIn: ['Vendor'], maxMB: 10, allowedFormats: ['.pdf', '.docx'], isMandatory: true },
  { id: 'dr-5', docType: 'PO Document', usedIn: ['Purchase'], maxMB: 10, allowedFormats: ['.pdf'], isMandatory: true },
  { id: 'dr-6', docType: 'Invoice', usedIn: ['Purchase'], maxMB: 10, allowedFormats: ['.pdf', '.png', '.jpg'], isMandatory: true },
  { id: 'dr-7', docType: 'Warranty Certificate', usedIn: ['Purchase', 'Hardware'], maxMB: 5, allowedFormats: ['.pdf', '.jpg', '.png'], isMandatory: false },
  { id: 'dr-8', docType: 'Asset Handover Form', usedIn: ['Hardware', 'Employee'], maxMB: 5, allowedFormats: ['.pdf', '.png', '.docx'], isMandatory: true },
  { id: 'dr-9', docType: 'Software License Agreement', usedIn: ['Software'], maxMB: 10, allowedFormats: ['.pdf', '.txt'], isMandatory: false }
];

export const initialEmployees: Employee[] = [
  {
    id: 'emp-101',
    empId: 'URCTS-E0101',
    name: 'Senthil Nathan',
    email: 'senthil.n@urcts.com',
    department: 'Software Engineering',
    designation: 'Senior Developer',
    location: 'Chennai - HQ',
    status: 'Active',
    doj: '2022-03-15',
    phone: '+91 98401 23456',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'emp-102',
    empId: 'URCTS-E0102',
    name: 'Deepika Mohan',
    email: 'deepika.m@urcts.com',
    department: 'Design & UX',
    designation: 'UI/UX Designer',
    location: 'Chennai - HQ',
    status: 'Active',
    doj: '2023-01-10',
    phone: '+91 98402 34567',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'emp-103',
    empId: 'URCTS-E0103',
    name: 'Arun Vijay',
    email: 'arun.v@urcts.com',
    department: 'IT Infrastructure',
    designation: 'System Administrator',
    location: 'Chennai - OMR Branch',
    status: 'Active',
    doj: '2021-06-01',
    phone: '+91 98403 45678',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'emp-104',
    empId: 'URCTS-E0104',
    name: 'Kavitha Ramesh',
    email: 'kavitha.r@urcts.com',
    department: 'Quality Assurance',
    designation: 'QA Lead',
    location: 'Bangalore - Tech Park',
    status: 'Active',
    doj: '2022-11-20',
    phone: '+91 98404 56789',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'emp-105',
    empId: 'URCTS-E0105',
    name: 'Manoj Kumar',
    email: 'manoj.k@urcts.com',
    department: 'Finance & Accounts',
    designation: 'Financial Analyst',
    location: 'Chennai - HQ',
    status: 'Active',
    doj: '2023-04-05',
    phone: '+91 98405 67890',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'emp-106',
    empId: 'URCTS-E0106',
    name: 'Bhavna Joshi',
    email: 'bhavna.j@urcts.com',
    department: 'Human Resources',
    designation: 'HR Executive',
    location: 'Chennai - HQ',
    status: 'Active',
    doj: '2023-08-15',
    phone: '+91 98406 78901',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'emp-107',
    empId: 'URCTS-E0107',
    name: 'Ganesh Subramanian',
    email: 'ganesh.s@urcts.com',
    department: 'Software Engineering',
    designation: 'DevOps Engineer',
    location: 'Bangalore - Tech Park',
    status: 'Active',
    doj: '2024-01-08',
    phone: '+91 98407 89012',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'emp-108',
    empId: 'URCTS-E0108',
    name: 'Nivedita Nair',
    email: 'nivedita.n@urcts.com',
    department: 'Sales & Marketing',
    designation: 'Marketing Executive',
    location: 'Hyderabad - Cybercity',
    status: 'Inactive',
    doj: '2022-09-01',
    phone: '+91 98408 90123',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
  }
];

export const initialAssets: Asset[] = [
  {
    id: 'ast-1',
    assetTag: 'URCTS-LAP-001',
    employeeName: 'Senthil Nathan',
    employeeId: 'URCTS-E0101',
    assetType: 'Laptop',
    model: 'Dell Latitude 5440',
    configuration: 'Intel Core i7 13th Gen, 14" FHD IPS',
    storage: '512 GB NVMe SSD',
    ram: '16 GB DDR5',
    dop: '2023-04-10',
    warrantyExpiry: '2026-04-09',
    remark: 'Assigned for primary software development',
    status: 'Assigned',
    cost: 88500,
    location: 'Chennai - HQ',
    department: 'Software Engineering'
  },
  {
    id: 'ast-2',
    assetTag: 'URCTS-LAP-002',
    employeeName: 'Deepika Mohan',
    employeeId: 'URCTS-E0102',
    assetType: 'Laptop',
    model: 'Apple MacBook Pro 16"',
    configuration: 'Apple M2 Pro 12-Core CPU, 19-Core GPU',
    storage: '1 TB SSD',
    ram: '32 GB Unified',
    dop: '2023-02-15',
    warrantyExpiry: '2026-02-14',
    remark: 'Assigned for UI/UX Design & High Res Graphics',
    status: 'Assigned',
    cost: 235000,
    location: 'Chennai - HQ',
    department: 'Design & UX'
  },
  {
    id: 'ast-3',
    assetTag: 'URCTS-LAP-003',
    employeeName: 'Arun Vijay',
    employeeId: 'URCTS-E0103',
    assetType: 'Laptop',
    model: 'ThinkPad T14 Gen 4',
    configuration: 'AMD Ryzen 7 PRO 7840U',
    storage: '1 TB SSD',
    ram: '32 GB LPDDR5x',
    dop: '2023-07-20',
    warrantyExpiry: '2026-07-19',
    remark: 'IT Infrastructure Management',
    status: 'Assigned',
    cost: 112000,
    location: 'Chennai - OMR Branch',
    department: 'IT Infrastructure'
  },
  {
    id: 'ast-4',
    assetTag: 'URCTS-MON-001',
    employeeName: 'Deepika Mohan',
    employeeId: 'URCTS-E0102',
    assetType: 'Monitor',
    model: 'Dell UltraSharp U2723QE 27" 4K',
    configuration: '4K UHD, USB-C Hub, IPS Black Technology',
    storage: 'N/A',
    ram: 'N/A',
    dop: '2023-03-01',
    warrantyExpiry: '2026-02-28',
    remark: 'Dual monitor setup for design',
    status: 'Assigned',
    cost: 46000,
    location: 'Chennai - HQ',
    department: 'Design & UX'
  },
  {
    id: 'ast-5',
    assetTag: 'URCTS-MON-002',
    employeeName: 'Senthil Nathan',
    employeeId: 'URCTS-E0101',
    assetType: 'Monitor',
    model: 'LG 27QN880-B Ergo 27"',
    configuration: 'QHD IPS with Ergonomic Arm',
    storage: 'N/A',
    ram: 'N/A',
    dop: '2023-05-12',
    warrantyExpiry: '2026-05-11',
    remark: 'Developer vertical monitor setup',
    status: 'Assigned',
    cost: 32500,
    location: 'Chennai - HQ',
    department: 'Software Engineering'
  },
  {
    id: 'ast-6',
    assetTag: 'URCTS-LAP-004',
    employeeName: 'Unassigned',
    employeeId: 'N/A',
    assetType: 'Laptop',
    model: 'HP ProBook 450 G10',
    configuration: 'Intel Core i5 13th Gen',
    storage: '512 GB SSD',
    ram: '16 GB DDR4',
    dop: '2024-01-15',
    warrantyExpiry: '2027-01-14',
    remark: 'In stock ready for onboarding',
    status: 'In Stock',
    cost: 72000,
    location: 'Chennai - HQ',
    department: 'IT Infrastructure'
  },
  {
    id: 'ast-7',
    assetTag: 'URCTS-LAP-005',
    employeeName: 'Unassigned',
    employeeId: 'N/A',
    assetType: 'Laptop',
    model: 'Dell Vostro 5630',
    configuration: 'Intel Core i5 13th Gen',
    storage: '512 GB SSD',
    ram: '16 GB DDR4',
    dop: '2024-02-10',
    warrantyExpiry: '2027-02-09',
    remark: 'In stock ready for onboarding',
    status: 'In Stock',
    cost: 68000,
    location: 'Bangalore - Tech Park',
    department: 'IT Infrastructure'
  },
  {
    id: 'ast-8',
    assetTag: 'URCTS-DESK-001',
    employeeName: 'Manoj Kumar',
    employeeId: 'URCTS-E0105',
    assetType: 'Desktop',
    model: 'HP OptiPlex 7010 Tower',
    configuration: 'Intel i7 13700, Dedicated Graphics',
    storage: '1 TB SSD + 2 TB HDD',
    ram: '32 GB DDR5',
    dop: '2022-10-05',
    warrantyExpiry: '2025-10-04',
    remark: 'Finance ERP workstation',
    status: 'Assigned',
    cost: 95000,
    location: 'Chennai - HQ',
    department: 'Finance & Accounts'
  },
  {
    id: 'ast-9',
    assetTag: 'URCTS-LAP-006',
    employeeName: 'Unassigned',
    employeeId: 'N/A',
    assetType: 'Laptop',
    model: 'Lenovo ThinkPad E14',
    configuration: 'Intel i5 11th Gen',
    storage: '256 GB SSD',
    ram: '8 GB DDR4',
    dop: '2021-05-10',
    warrantyExpiry: '2024-05-09',
    remark: 'Motherboard error - Sent for service warranty check',
    status: 'Repair',
    cost: 55000,
    location: 'Chennai - HQ',
    department: 'IT Infrastructure'
  },
  {
    id: 'ast-10',
    assetTag: 'URCTS-SVR-001',
    employeeName: 'Unassigned',
    employeeId: 'N/A',
    assetType: 'Server',
    model: 'Dell PowerEdge R660 Rack Server',
    configuration: '2x Intel Xeon Silver 4416+, Dual Power Supply',
    storage: '8x 1.92TB NVMe SSD Enterprise RAID 10',
    ram: '128 GB DDR5 ECC',
    dop: '2023-09-01',
    warrantyExpiry: '2028-08-31',
    remark: 'Primary On-Premise Virtualization Host',
    status: 'Assigned',
    cost: 650000,
    location: 'Chennai - HQ',
    department: 'IT Infrastructure'
  },
  {
    id: 'ast-11',
    assetTag: 'URCTS-LAP-007',
    employeeName: 'Unassigned',
    employeeId: 'N/A',
    assetType: 'Laptop',
    model: 'Dell Inspiron 3593',
    configuration: 'Intel i3 10th Gen',
    storage: '1 TB HDD',
    ram: '4 GB DDR4',
    dop: '2019-02-12',
    warrantyExpiry: '2022-02-11',
    remark: 'Outdated, physical display damage - Recommended for e-waste scrap',
    status: 'Scrap',
    cost: 38000,
    location: 'Chennai - HQ',
    department: 'IT Infrastructure'
  }
];

export const initialSoftware: Software[] = [
  {
    id: 'sw-1',
    name: 'Microsoft 365 Business Premium',
    publisher: 'Microsoft Corporation',
    category: 'Productivity Suite',
    version: '2026 Cloud',
    licenseType: 'Subscription',
    quantity: 100,
    assignedQty: 84,
    purchaseDate: '2025-09-15',
    expiryDate: '2026-09-14',
    cost: 1450000,
    status: 'Active',
    assignedEmployees: ['emp-101', 'emp-102', 'emp-103', 'emp-104', 'emp-105', 'emp-106']
  },
  {
    id: 'sw-2',
    name: 'Adobe Creative Cloud All Apps',
    publisher: 'Adobe Inc.',
    category: 'Design & Motion',
    version: '2026',
    licenseType: 'Subscription',
    quantity: 15,
    assignedQty: 12,
    purchaseDate: '2025-10-01',
    expiryDate: '2026-09-30',
    cost: 820000,
    status: 'Active',
    assignedEmployees: ['emp-102']
  },
  {
    id: 'sw-3',
    name: 'JetBrains All Products Pack',
    publisher: 'JetBrains s.r.o.',
    category: 'Developer Tools',
    version: '2026.1',
    licenseType: 'Subscription',
    quantity: 30,
    assignedQty: 28,
    purchaseDate: '2025-09-25',
    expiryDate: '2026-09-24',
    cost: 650000,
    status: 'Expiring', // ~27 days remaining from 2026-08-28
    assignedEmployees: ['emp-101', 'emp-107']
  },
  {
    id: 'sw-4',
    name: 'Sophos Intercept X Endpoint Security',
    publisher: 'Sophos Group plc',
    category: 'Security & Antivirus',
    version: 'v2026',
    licenseType: 'Subscription',
    quantity: 120,
    assignedQty: 95,
    purchaseDate: '2025-09-10',
    expiryDate: '2026-09-09',
    cost: 360000,
    status: 'Critical', // 12 days remaining from 2026-08-28
    assignedEmployees: ['emp-101', 'emp-102', 'emp-103', 'emp-104']
  },
  {
    id: 'sw-5',
    name: 'AutoCAD 2024 Architecture',
    publisher: 'Autodesk',
    category: 'Design & Motion',
    version: '2024',
    licenseType: 'Perpetual',
    quantity: 5,
    assignedQty: 4,
    purchaseDate: '2023-01-10',
    expiryDate: '2026-08-15',
    cost: 450000,
    status: 'Expired', // Expired on 2026-08-15
    assignedEmployees: []
  },
  {
    id: 'sw-6',
    name: 'Figma Organization Plan',
    publisher: 'Figma Inc.',
    category: 'Design & Motion',
    version: 'Cloud',
    licenseType: 'Subscription',
    quantity: 20,
    assignedQty: 18,
    purchaseDate: '2025-11-01',
    expiryDate: '2026-10-31',
    cost: 540000,
    status: 'Active',
    assignedEmployees: ['emp-102']
  },
  {
    id: 'sw-7',
    name: 'Jira Software & Confluence Cloud',
    publisher: 'Atlassian',
    category: 'Developer Tools',
    version: 'Cloud Standard',
    licenseType: 'Subscription',
    quantity: 100,
    assignedQty: 90,
    purchaseDate: '2025-12-15',
    expiryDate: '2026-12-14',
    cost: 1100000,
    status: 'Active',
    assignedEmployees: ['emp-101', 'emp-104']
  }
];

export const initialVendors: Vendor[] = [
  {
    id: 'vnd-1',
    code: 'VND-DEL-01',
    name: 'Dell India Pvt Ltd',
    contactPerson: 'Ramesh Sundar',
    email: 'enterprise_sales@dell.co.in',
    phone: '+91 80 6789 1234',
    location: 'Bangalore',
    address: 'Divyasree Greens, Inner Ring Road, Domlur, Bangalore 560071',
    gstNo: '29AAACD1234E1Z5',
    status: 'Active',
    documents: [
      { id: 'vd-1', docType: 'GST Certificate', name: 'Dell_GST_2025.pdf', uploadDate: '2025-01-10', fileSize: '1.4 MB' },
      { id: 'vd-2', docType: 'Vendor Agreement', name: 'URCTS_Dell_MSA_Signed.pdf', uploadDate: '2025-01-12', fileSize: '3.1 MB' }
    ]
  },
  {
    id: 'vnd-2',
    code: 'VND-RED-02',
    name: 'Redington India Ltd',
    contactPerson: 'Suresh Menon',
    email: 'software_licenses@redington.co.in',
    phone: '+91 44 4224 3355',
    location: 'Chennai',
    address: 'SPL Guindy House, 95 Mount Road, Guindy, Chennai 600032',
    gstNo: '33AAACR4321F1Z2',
    status: 'Active',
    documents: [
      { id: 'vd-3', docType: 'GST Certificate', name: 'Redington_GST.pdf', uploadDate: '2025-02-01', fileSize: '980 KB' },
      { id: 'vd-4', docType: 'MSME Certificate', name: 'Redington_MSME.pdf', uploadDate: '2025-02-01', fileSize: '640 KB' }
    ]
  },
  {
    id: 'vnd-3',
    code: 'VND-SWO-03',
    name: 'SoftwareOne India Pvt Ltd',
    contactPerson: 'Anita Kapoor',
    email: 'india.orders@softwareone.com',
    phone: '+91 124 489 7600',
    location: 'Gurugram',
    address: 'DLF Cyber City, Phase III, Gurugram 122002',
    gstNo: '06AAACS5678G1Z8',
    status: 'Active',
    documents: [
      { id: 'vd-5', docType: 'Vendor Agreement', name: 'SoftwareOne_SLA.pdf', uploadDate: '2025-03-15', fileSize: '2.2 MB' }
    ]
  },
  {
    id: 'vnd-4',
    code: 'VND-CMP-04',
    name: 'CompuAge Infocom Ltd',
    contactPerson: 'Vikram Joshi',
    email: 'sales@compuageindia.com',
    phone: '+91 22 6711 4444',
    location: 'Mumbai',
    address: 'Vile Parle East, Mumbai 400057',
    gstNo: '27AAACC9988H1Z3',
    status: 'Inactive',
    documents: []
  }
];

export const initialPurchases: Purchase[] = [
  {
    id: 'pch-1',
    poNo: 'PO-URCTS-2026-089',
    invoiceNo: 'INV-DELL-98721',
    vendorId: 'vnd-1',
    vendorName: 'Dell India Pvt Ltd',
    productType: 'Hardware',
    itemDetails: '10x Dell Latitude 5440 Laptops + 10x Dell Monitors 27"',
    quantity: 20,
    purchaseDate: '2026-02-10',
    amount: 1345000,
    paymentStatus: 'Paid',
    warranty: '3 Years ProSupport Plus',
    remark: 'Q1 Batch hardware refresh for dev teams',
    documents: [
      { id: 'pd-1', docType: 'PO Document', name: 'PO-URCTS-2026-089.pdf', uploadDate: '2026-02-10' },
      { id: 'pd-2', docType: 'Invoice', name: 'INV-DELL-98721.pdf', uploadDate: '2026-02-12' }
    ]
  },
  {
    id: 'pch-2',
    poNo: 'PO-URCTS-2026-094',
    invoiceNo: 'INV-SWO-45120',
    vendorId: 'vnd-3',
    vendorName: 'SoftwareOne India Pvt Ltd',
    productType: 'Software',
    itemDetails: 'Microsoft 365 Business Premium 100 Annual Subscriptions',
    quantity: 100,
    purchaseDate: '2025-09-10',
    amount: 1450000,
    paymentStatus: 'Paid',
    warranty: '1 Year Subscription Support',
    remark: 'Annual company enterprise agreement renewal',
    documents: [
      { id: 'pd-3', docType: 'PO Document', name: 'PO-URCTS-2026-094.pdf', uploadDate: '2025-09-10' }
    ]
  },
  {
    id: 'pch-3',
    poNo: 'PO-URCTS-2026-112',
    invoiceNo: 'INV-RED-11204',
    vendorId: 'vnd-2',
    vendorName: 'Redington India Ltd',
    productType: 'Software',
    itemDetails: 'Sophos Intercept X 120 Endpoints & JetBrains Licenses',
    quantity: 150,
    purchaseDate: '2026-08-01',
    amount: 1010000,
    paymentStatus: 'Pending',
    warranty: '1 Year License',
    remark: 'Payment under approval by Finance department',
    documents: []
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-28 10:30:15',
    entityId: 'ast-1',
    entityName: 'URCTS-LAP-001 (Dell Latitude 5440)',
    activityType: 'Assigned',
    performedBy: 'Rajesh Kumar',
    performedRole: 'Super Admin',
    details: 'Asset assigned to employee Senthil Nathan (URCTS-E0101)'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-27 14:15:00',
    entityId: 'sw-4',
    entityName: 'Sophos Intercept X Endpoint Security',
    activityType: 'Expiry',
    performedBy: 'System Monitor',
    performedRole: 'Admin',
    details: 'License expiration warning triggered: 12 days remaining'
  },
  {
    id: 'log-3',
    timestamp: '2026-08-25 11:45:22',
    entityId: 'pch-3',
    entityName: 'PO-URCTS-2026-112',
    activityType: 'Purchase',
    performedBy: 'Priya Sharma',
    performedRole: 'Admin',
    details: 'Created Purchase Order for Redington India Ltd amounting to ₹10,10,000'
  },
  {
    id: 'log-4',
    timestamp: '2026-08-20 09:20:10',
    entityId: 'emp-107',
    entityName: 'Ganesh Subramanian',
    activityType: 'Created',
    performedBy: 'Anitha Sundaram',
    performedRole: 'HR',
    details: 'Onboarded new employee into Software Engineering department'
  },
  {
    id: 'log-5',
    timestamp: '2026-08-15 16:50:00',
    entityId: 'sw-5',
    entityName: 'AutoCAD 2024 Architecture',
    activityType: 'Expiry',
    performedBy: 'System Monitor',
    performedRole: 'Admin',
    details: 'Software license EXPIRED on 2026-08-15'
  }
];
