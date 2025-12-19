import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { Plus, Edit, Trash2, Building, Search, MoreVertical, Users, DollarSign } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const DepartmentList = () => {
    const { user } = useAuth();
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const fetchDepartments = async () => {
        try {
            const res = await api.get('/departments');
            if (res.data.success) {
                setDepartments(res.data.data);
            }
        } catch (error) {
            console.error('Error fetching departments', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this department?')) {
            try {
                await api.delete(`/departments/${id}`);
                fetchDepartments();
            } catch (error) {
                console.error('Error deleting department', error);
            }
        }
    };

    const filteredDepartments = departments.filter(dept =>
        dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (dept.manager?.username || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getDeptStyle = (index) => {
        const styles = [
            { bg: 'bg-[#E0F2F1] dark:bg-teal-900/20', icon: 'text-teal-600 dark:text-teal-400', iconBg: 'bg-teal-500', border: 'border-white dark:border-teal-900/30' },
            { bg: 'bg-[#E3F2FD] dark:bg-blue-900/20', icon: 'text-blue-600 dark:text-blue-400', iconBg: 'bg-blue-500', border: 'border-white dark:border-blue-900/30' },
            { bg: 'bg-[#E8F5E9] dark:bg-green-900/20', icon: 'text-green-600 dark:text-green-400', iconBg: 'bg-green-500', border: 'border-white dark:border-green-900/30' },
            { bg: 'bg-[#FFF3E0] dark:bg-orange-900/20', icon: 'text-orange-600 dark:text-orange-400', iconBg: 'bg-orange-500', border: 'border-white dark:border-orange-900/30' },
            { bg: 'bg-[#FCE4EC] dark:bg-pink-900/20', icon: 'text-pink-600 dark:text-pink-400', iconBg: 'bg-pink-500', border: 'border-white dark:border-pink-900/30' },
            { bg: 'bg-[#E0F7FA] dark:bg-cyan-900/20', icon: 'text-cyan-600 dark:text-cyan-400', iconBg: 'bg-cyan-500', border: 'border-white dark:border-cyan-900/30' },
        ];
        return styles[index % styles.length];
    };

    const formatCurrency = (amount) => {
        if (!amount) return '$0.0M';
        const millions = amount / 1000000;
        return `$${millions.toFixed(1)}M`;
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0DB29A]"></div>
        </div>
    );

    return (
        <div className="space-y-8 pb-10">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                    <h2 className="text-[32px] font-bold text-[#0F172A] dark:text-white tracking-tight">Departments</h2>
                    <p className="text-[#64748B] dark:text-slate-400 text-sm mt-0.5 font-medium">Manage company departments</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    {/* Search Bar matching image */}
                    <div className="relative w-full sm:w-[320px] group">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] dark:text-slate-500 group-focus-within:text-[#0DB29A] transition-colors" />
                        <input
                            type="text"
                            placeholder="Search departments..."
                            className="w-full pl-11 pr-4 py-2.5 bg-[#F1F5F9]/50 dark:bg-slate-800/50 border border-transparent dark:border-slate-700/50 rounded-[14px] text-sm focus:outline-none focus:ring-2 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 dark:text-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {user?.role === 'Admin' && (
                        <Link to="/departments/add" className="flex items-center gap-2 px-6 py-2.5 bg-[#0DB29A] text-white rounded-xl text-sm font-bold hover:bg-[#0C9F89] shadow-lg shadow-[#0DB29A]/15 active:scale-95 transition-all w-full sm:w-auto justify-center">
                            <Plus size={20} /> Add Department
                        </Link>
                    )}
                </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredDepartments.map((dept, index) => {
                    const style = getDeptStyle(index);
                    return (
                        <div key={dept.id} className={`${style.bg} p-8 rounded-[2.5rem] border ${style.border} shadow-sm hover:shadow-md transition-all group relative`}>
                            {/* Card Content */}
                            <div className="flex items-start justify-between mb-8">
                                <div className={`p-4 bg-white/40 rounded-2xl ${style.icon} border border-white/40 shadow-sm shadow-black/5`}>
                                    <Building size={28} />
                                </div>
                                <div className="flex items-center gap-1">
                                    {user?.role === 'Admin' ? (
                                        <div className="flex items-center gap-2">
                                            <Link to={`/departments/edit/${dept.id}`} className="p-2 text-[#64748B] hover:text-[#0DB29A] hover:bg-white/50 rounded-xl transition-all">
                                                <Edit size={18} />
                                            </Link>
                                            <button onClick={() => handleDelete(dept.id)} className="p-2 text-[#64748B] hover:text-red-500 hover:bg-white/50 rounded-xl transition-all">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ) : (
                                        <button className="p-2 text-[#64748B] hover:bg-white/50 rounded-xl transition-all">
                                            <MoreVertical size={20} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            <h3 className="text-[24px] font-bold text-[#0F172A] dark:text-white leading-tight">{dept.name}</h3>
                            <p className="text-sm text-[#475569] dark:text-slate-400 mt-1.5 font-medium opacity-80">
                                Managed by {dept.manager?.username || 'Unassigned'}
                            </p>

                            {/* Stats matching image footer */}
                            <div className="mt-10 flex items-center justify-between">
                                <div className="flex items-center gap-2.5 text-[#64748B] dark:text-slate-400 font-bold text-[14px]">
                                    <Users size={20} className="text-[#94A3B8] dark:text-slate-500" />
                                    <span>{dept.employeeCount || 0} employees</span>
                                </div>
                                <div className="flex items-center gap-2.5 text-[#64748B] dark:text-slate-400 font-bold text-[14px]">
                                    <DollarSign size={20} className="text-[#94A3B8] dark:text-slate-500" />
                                    <span>{formatCurrency(dept.totalSalary)}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredDepartments.length === 0 && (
                <div className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-sm py-32 rounded-[3rem] border border-white dark:border-slate-700 text-center">
                    <div className="w-24 h-24 bg-[#F1F5F9] dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <Building className="text-[#94A3B8] dark:text-slate-500 w-12 h-12" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">No departments found</h3>
                    <p className="text-[#64748B] dark:text-slate-400 font-medium mt-2 max-w-sm mx-auto">Try adjusting your search term or add a new department to get started.</p>
                </div>
            )}
        </div>
    );
};

export default DepartmentList;
