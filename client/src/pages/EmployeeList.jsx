import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Plus, Search, MoreVertical, ChevronDown, Download, Trash2, Edit } from 'lucide-react';

const EmployeeList = () => {
    const { user } = useAuth();
    const [employees, setEmployees] = useState([]);
    const [filteredEmployees, setFilteredEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [deptFilter, setDeptFilter] = useState('All');
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const query = params.get('search');
        if (query) {
            setSearch(query);
        }
    }, [location.search]);

    const fetchData = async () => {
        try {
            const [empRes, deptRes] = await Promise.all([
                api.get('/employees'),
                api.get('/departments')
            ]);
            if (empRes.data.success) {
                setEmployees(empRes.data.data);
                setFilteredEmployees(empRes.data.data);
            }
            if (deptRes.data.success) {
                setDepartments(deptRes.data.data);
            }
        } catch (error) {
            console.error('Error fetching data', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        let filtered = employees;

        if (search) {
            const query = search.toLowerCase();
            filtered = filtered.filter(emp =>
                emp.first_name.toLowerCase().includes(query) ||
                emp.last_name.toLowerCase().includes(query) ||
                emp.email.toLowerCase().includes(query) ||
                emp.designation?.toLowerCase().includes(query)
            );
        }

        if (statusFilter !== 'All') {
            filtered = filtered.filter(emp => emp.status === statusFilter);
        }

        if (deptFilter !== 'All') {
            filtered = filtered.filter(emp => emp.Department?.name === deptFilter);
        }

        setFilteredEmployees(filtered);
    }, [search, statusFilter, deptFilter, employees]);

    const handleDownload = () => {
        if (filteredEmployees.length === 0) return;

        const headers = ["First Name", "Last Name", "Email", "Department", "Designation", "Status", "Join Date"];
        const csvContent = [
            headers.join(','),
            ...filteredEmployees.map(emp => [
                emp.first_name,
                emp.last_name,
                emp.email,
                emp.Department?.name || 'Unassigned',
                emp.designation || 'Staff',
                emp.status || 'Active',
                emp.join_date ? new Date(emp.join_date).toLocaleDateString() : 'N/A'
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `employees_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this employee?')) return;
        try {
            const res = await api.delete(`/employees/${id}`);
            if (res.data.success) {
                fetchData();
            }
        } catch (error) {
            console.error('Error deleting employee', error);
            alert('Error deleting employee');
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0DB29A]"></div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-[28px] font-bold text-[#0F172A] tracking-tight">Employees</h2>
                    <p className="text-[#64748B] text-sm mt-0.5 font-medium">Manage your team members</p>
                </div>
            </div>

            <div className="bg-white rounded-[1.5rem] border border-[#E2E8F0] shadow-sm overflow-hidden">
                <div className="p-6 flex flex-wrap items-center gap-4 border-b border-[#F1F5F9]">
                    <div className="relative flex-1 min-w-[300px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] w-4.5 h-4.5" />
                        <input
                            type="text"
                            className="w-full pl-11 pr-4 py-2.5 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all placeholder:text-[#94A3B8] placeholder:font-medium dark:text-white"
                            placeholder="Search by name, email, or position..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={deptFilter}
                        onChange={(e) => setDeptFilter(e.target.value)}
                        className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-xl text-sm font-bold text-[#475569] dark:text-white hover:bg-[#F1F5F9] transition-all outline-none"
                    >
                        <option value="All">All Departments</option>
                        {departments.map(dept => (
                            <option key={dept.id} value={dept.name}>{dept.name}</option>
                        ))}
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-xl text-sm font-bold text-[#475569] dark:text-white hover:bg-[#F1F5F9] transition-all outline-none"
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    <button
                        onClick={handleDownload}
                        className="p-2.5 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-xl text-[#475569] dark:text-slate-400 hover:bg-[#F1F5F9] transition-all"
                        title="Download CSV"
                    >
                        <Download size={20} />
                    </button>

                    {user?.role === 'Admin' && (
                        <Link to="/employees/add" className="flex items-center gap-2 px-5 py-2.5 bg-[#0DB29A] text-white rounded-xl text-sm font-bold hover:bg-[#0C9F89] shadow-lg shadow-[#0DB29A]/15 active:scale-95 transition-all">
                            <Plus size={20} /> Add Employee
                        </Link>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F8FAFC]/50">
                                <th className="px-6 py-4 text-[12px] font-bold text-[#64748B] uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-4 text-[12px] font-bold text-[#64748B] uppercase tracking-wider">Department</th>
                                <th className="px-6 py-4 text-[12px] font-bold text-[#64748B] uppercase tracking-wider">Position</th>
                                <th className="px-6 py-4 text-[12px] font-bold text-[#64748B] uppercase tracking-wider text-center">Status</th>
                                <th className="px-6 py-4 text-[12px] font-bold text-[#64748B] uppercase tracking-wider">Join Date</th>
                                {user?.role === 'Admin' && (
                                    <th className="px-6 py-4 text-[12px] font-bold text-[#64748B] uppercase tracking-wider text-right">Actions</th>
                                )}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9]">
                            {filteredEmployees.map((employee) => (
                                <tr key={employee.id} className="group hover:bg-[#F8FAFC]/50 transition-colors border-b border-[#F1F5F9]/50 last:border-0">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm flex-shrink-0">
                                                <img
                                                    className="w-full h-full object-cover"
                                                    src={employee.profile_picture_url ? `http://127.0.0.1:5000/${employee.profile_picture_url}` : `https://ui-avatars.com/api/?name=${employee.first_name}+${employee.last_name}&background=0DB29A&color=fff&bold=true`}
                                                    alt=""
                                                />
                                            </div>
                                            <div>
                                                <p className="font-bold text-[#0F172A] text-[15px] leading-tight">{employee.first_name} {employee.last_name}</p>
                                                <p className="text-[12px] text-[#94A3B8] font-bold mt-1 tracking-tight">{employee.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-[14px] font-bold text-[#475569]">
                                            {employee.Department?.name || 'Unassigned'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-[13px] font-medium text-[#64748B]">
                                            {employee.designation || 'Staff'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${employee.status === 'Active'
                                            ? 'bg-[#E7F7F1] text-[#0DB29A]'
                                            : 'bg-[#FFF4E5] text-[#FF9500]'
                                            }`}>
                                            {employee.status || 'Active'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="text-[13px] font-bold text-[#64748B]">
                                            {employee.join_date ? new Date(employee.join_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Jan 01, 2023'}
                                        </div>
                                    </td>
                                    {user?.role === 'Admin' && (
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link to={`/employees/edit/${employee.id}`} className="p-2 text-[#94A3B8] hover:text-[#0DB29A] hover:bg-teal-50 dark:hover:bg-teal-900/20 rounded-xl transition-all" title="Edit">
                                                    <Edit size={16} />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(employee.id)}
                                                    className="p-2 text-[#94A3B8] hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredEmployees.length === 0 && (
                    <div className="py-24 text-center">
                        <div className="w-20 h-20 bg-[#F1F5F9] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="text-[#94A3B8] w-10 h-10" />
                        </div>
                        <h3 className="text-lg font-bold text-[#0F172A]">No employees found</h3>
                        <p className="text-[#64748B] font-medium">Try adjusting your search or filters</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmployeeList;
