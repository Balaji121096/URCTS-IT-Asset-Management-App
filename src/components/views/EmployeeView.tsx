import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { Pagination } from '../common/Pagination';
import { EmployeeModal } from '../modals/EmployeeModal';
import { Employee } from '../../types';
import { exportToExcel } from '../../utils/exportUtils';
import {
  Users, Plus, Search, RefreshCw, ArrowLeft, Edit3, Trash2,
  FileText, Laptop, AppWindow, Mail, Phone, MapPin, Building
} from 'lucide-react';

export const EmployeeView: React.FC = () => {
  const { employees, deleteEmployee, assets, software, navigateTo, currentUser } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [viewingEmployee, setViewingEmployee] = useState<Employee | null>(null);

  // Compute Metrics
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'Active').length;
  const inactiveEmployees = employees.filter(e => e.status === 'Inactive').length;

  // Filtered List
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.empId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;
    const matchesDept = deptFilter === 'All' || emp.department === deptFilter;

    return matchesSearch && matchesStatus && matchesDept;
  });

  const itemsPerPage = 10;
  const paginatedEmployees = filteredEmployees.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const canEdit = currentUser?.role !== 'Viewer';

  const handleEdit = (emp: Employee, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingEmployee(emp);
    setIsModalOpen(true);
  };

  const handleDelete = (emp: Employee, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to remove employee ${emp.name} (${emp.empId})?`)) {
      deleteEmployee(emp.id);
    }
  };

  const handleExport = () => {
    const exportData = filteredEmployees.map((e, idx) => ({
      'S.No': idx + 1,
      'Employee ID': e.empId,
      'Full Name': e.name,
      'Email': e.email,
      'Phone': e.phone,
      'Department': e.department,
      'Designation': e.designation,
      'Location': e.location,
      'DOJ': e.doj,
      'Status': e.status
    }));
    exportToExcel(exportData, 'URCTS_Employee_Directory');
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
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Employee Directory</h2>
            <p className="text-xs text-slate-500">Manage workforce profiles, hardware asset allocations, and software licenses.</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExport}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-2"
          >
            <FileText className="w-4 h-4 text-purple-600" />
            <span>Export Directory</span>
          </button>

          {canEdit && (
            <button
              onClick={() => { setEditingEmployee(null); setIsModalOpen(true); }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-500/20 flex items-center space-x-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Employee</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="text-xs font-semibold text-slate-500 uppercase">Total Employees</p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{totalEmployees}</p>
        </div>
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase">Active Workforce</p>
          <p className="text-2xl font-extrabold text-emerald-950 dark:text-emerald-100 mt-1">{activeEmployees}</p>
        </div>
        <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-2xl">
          <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 uppercase">Inactive / Relieved</p>
          <p className="text-2xl font-extrabold text-rose-950 dark:text-rose-100 mt-1">{inactiveEmployees}</p>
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
            placeholder="Search employee name, ID, email, dept..."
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
            <option value="On Leave">On Leave</option>
          </select>

          <button
            onClick={() => { setSearchTerm(''); setStatusFilter('All'); setDeptFilter('All'); setCurrentPage(1); }}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Refresh List"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
          </button>
        </div>

      </div>

      {/* Directory Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">Employee ID & Name</th>
                <th className="py-3 px-4">Email & Phone</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Designation</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">DOJ</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedEmployees.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No employees found matching filter.
                  </td>
                </tr>
              ) : (
                paginatedEmployees.map(emp => (
                  <tr
                    key={emp.id}
                    onClick={() => setViewingEmployee(emp)}
                    className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/20"
                        />
                        <div>
                          <button
                            className="font-bold text-blue-700 dark:text-blue-400 hover:underline text-left block"
                          >
                            {emp.name}
                          </button>
                          <p className="text-[10px] text-slate-400 font-mono">{emp.empId}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{emp.email}</p>
                      <p className="text-[10px] text-slate-400">{emp.phone}</p>
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      {emp.department}
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-600 dark:text-slate-400">
                      {emp.designation}
                    </td>

                    <td className="py-3.5 px-4 font-medium text-slate-600 dark:text-slate-400">
                      {emp.location}
                    </td>

                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 font-medium">
                      {emp.doj}
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge label={emp.status} />
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-1" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={e => handleEdit(emp, e)}
                        className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        title="Edit Employee"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {canEdit && (
                        <button
                          onClick={e => handleDelete(emp, e)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                          title="Delete Employee"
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
          totalItems={filteredEmployees.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Employee Modal for Add/Edit */}
      <EmployeeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        employeeToEdit={editingEmployee}
      />

      {/* Viewing Employee Detail Drawer/Modal */}
      {viewingEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5">
            <div className="flex items-center space-x-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <img
                src={viewingEmployee.avatar}
                alt={viewingEmployee.name}
                className="w-14 h-14 rounded-2xl object-cover ring-4 ring-blue-500/20"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{viewingEmployee.name}</h3>
                  <Badge label={viewingEmployee.status} />
                </div>
                <p className="text-xs text-blue-600 font-mono font-semibold">{viewingEmployee.empId} • {viewingEmployee.designation}</p>
                <p className="text-xs text-slate-500">{viewingEmployee.department} • {viewingEmployee.location}</p>
              </div>
            </div>

            {/* Assigned Assets section */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <Laptop className="w-4 h-4 text-blue-600" />
                <span>Assigned Hardware Assets</span>
              </h4>
              {assets.filter(a => a.employeeId === viewingEmployee.empId).length === 0 ? (
                <p className="text-xs text-slate-400 italic p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">No hardware assets currently assigned to this employee.</p>
              ) : (
                <div className="space-y-2">
                  {assets.filter(a => a.employeeId === viewingEmployee.empId).map(ast => (
                    <div key={ast.id} className="p-3 bg-blue-50/60 dark:bg-blue-950/40 rounded-xl text-xs flex items-center justify-between border border-blue-100 dark:border-blue-900">
                      <div>
                        <p className="font-bold text-blue-950 dark:text-blue-200">{ast.assetTag} ({ast.model})</p>
                        <p className="text-[11px] text-blue-700 dark:text-blue-400">{ast.configuration} • {ast.ram}</p>
                      </div>
                      <Badge label={ast.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Assigned Software section */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <AppWindow className="w-4 h-4 text-teal-600" />
                <span>Allocated Software Licenses</span>
              </h4>
              {software.filter(s => s.assignedEmployees?.includes(viewingEmployee.id)).length === 0 ? (
                <p className="text-xs text-slate-400 italic p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">No dedicated software licenses allocated.</p>
              ) : (
                <div className="space-y-2">
                  {software.filter(s => s.assignedEmployees?.includes(viewingEmployee.id)).map(sw => (
                    <div key={sw.id} className="p-3 bg-teal-50/60 dark:bg-teal-950/40 rounded-xl text-xs flex items-center justify-between border border-teal-100 dark:border-teal-900">
                      <div>
                        <p className="font-bold text-teal-950 dark:text-teal-200">{sw.name}</p>
                        <p className="text-[11px] text-teal-700 dark:text-teal-400">{sw.publisher} • {sw.version}</p>
                      </div>
                      <Badge label={sw.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setViewingEmployee(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
