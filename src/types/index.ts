export type UserRole = 'Super Admin' | 'Admin' | 'Manager' | 'HR' | 'Viewer';

export interface User {
  id: string;
  username: string;
  password?: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
  avatar: string;
  doj: string;
}

export type AssetType = 'Laptop' | 'Monitor' | 'Desktop' | 'Keyboard' | 'Server' | string;
export type AssetStatus = 'In Stock' | 'Assigned' | 'Repair' | 'Scrap';

export interface Asset {
  id: string;
  assetTag: string;
  employeeName: string;
  employeeId: string;
  assetType: AssetType;
  model: string;
  configuration: string;
  storage: string;
  ram: string;
  dop: string; // Date of Purchase YYYY-MM-DD
  warrantyExpiry: string; // YYYY-MM-DD
  remark: string;
  status: AssetStatus;
  cost: number;
  location: string;
  department: string;
  handoverDoc?: string; // base64 / filename
  warrantyDoc?: string; // base64 / filename
}

export type LicenseType = 'Perpetual' | 'Subscription' | 'Volume' | 'OEM';
export type SoftwareStatus = 'Active' | 'Expiring' | 'Critical' | 'Expired';

export interface Software {
  id: string;
  name: string;
  publisher: string;
  category: string;
  version: string;
  licenseType: LicenseType;
  quantity: number;
  assignedQty: number;
  purchaseDate: string;
  expiryDate: string;
  cost: number;
  status: SoftwareStatus;
  assignedEmployees?: string[]; // Array of Employee IDs
  licenseDoc?: string;
}

export type EmployeeStatus = 'Active' | 'Inactive' | 'On Leave';

export interface Employee {
  id: string;
  empId: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  location: string;
  status: EmployeeStatus;
  doj: string;
  phone: string;
  avatar: string;
}

export type VendorStatus = 'Active' | 'Inactive' | 'Blacklisted';

export interface VendorDoc {
  id: string;
  docType: string;
  name: string;
  uploadDate: string;
  fileData?: string;
  fileSize?: string;
}

export interface Vendor {
  id: string;
  code: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  address: string;
  gstNo: string;
  status: VendorStatus;
  documents: VendorDoc[];
}

export type ProductType = 'Hardware' | 'Software' | 'Other';
export type PaymentStatus = 'Pending' | 'Partial' | 'Paid' | 'Overdue';

export interface PurchaseDoc {
  id: string;
  docType: 'PO Document' | 'Invoice' | 'Warranty Certificate' | string;
  name: string;
  uploadDate: string;
  fileData?: string;
}

export interface Purchase {
  id: string;
  poNo: string;
  invoiceNo: string;
  vendorId: string;
  vendorName: string;
  productType: ProductType;
  itemDetails: string;
  quantity: number;
  purchaseDate: string;
  amount: number;
  paymentStatus: PaymentStatus;
  warranty: string;
  remark: string;
  documents: PurchaseDoc[];
}

export type ActivityType = 'Created' | 'Updated' | 'Deleted' | 'Assigned' | 'Unassigned' | 'Maintenance' | 'Expiry' | 'Purchase';

export interface ActivityLog {
  id: string;
  timestamp: string;
  entityId: string;
  entityName: string;
  activityType: ActivityType;
  performedBy: string;
  performedRole: UserRole;
  details: string;
}

export interface DocumentRule {
  id: string;
  docType: string;
  usedIn: string[];
  maxMB: number;
  allowedFormats: string[];
  isMandatory: boolean;
}

export interface MasterData {
  assetTypes: string[];
  assetStatuses: string[];
  departments: string[];
  designations: string[];
  locations: string[];
  softwareCategories: string[];
  licenseTypes: string[];
  paymentStatuses: string[];
  productTypes: string[];
  employeeStatuses: string[];
  vendorStatuses: string[];
  activityTypes: string[];
}

export interface CompanySettings {
  name: string;
  address: string;
  gstNo: string;
  panNo: string;
  email: string;
  phone: string;
  website: string;
  logoUrl?: string;
  documents: VendorDoc[];
}
