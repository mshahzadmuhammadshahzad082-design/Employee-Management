import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import { ClipboardList, Plus, Check, X, Clock, Calendar, User, Search, Filter } from 'lucide-react';

const Leaves = () => {
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('All');
    const { user } = useAuth();
    const navigate = useNavigate();

    const fetchLeaves = async () => {
        try {
            const res = await api.get('/leaves');
            if (res.data.success) {
                setLeaves(res.data.data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    const handleStatusUpdate = async (id, status) => {
        if (!window.confirm(`Are you sure you want to ${status.toLowerCase()} this leave request?`)) return;
        try {
            await api.put(`/leaves/${id}/status`, { status });
            fetchLeaves();
        } catch {
            alert("Error updating status");
        }
    };

    const calculateDays = (start, end) => {
        const s = new Date(start);
        const e = new Date(end);
        const diffTime = Math.abs(e - s);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        return diffDays;
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        return new Date(dateString).toISOString().split('T')[0];
    };

    const counts = {
        All: leaves.length,
        Pending: leaves.filter(l => l.status === 'Pending').length,
        Approved: leaves.filter(l => l.status === 'Approved').length,
        Rejected: leaves.filter(l => l.status === 'Rejected').length
    };

    const filteredLeaves = leaves.filter(leave => {
        const matchesSearch = `${leave.Employee?.first_name} ${leave.Employee?.last_name}`.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTab = activeTab === 'All' || leave.status === activeTab;
        return matchesSearch && matchesTab;
    });

    const getLeaveTypeStyle = (type) => {
        const styles = {
            Sick: 'bg-red-50 text-red-600',
            Annual: 'bg-blue-50 text-blue-600',
            Casual: 'bg-orange-50 text-orange-600',
            Unpaid: 'bg-slate-50 text-slate-600'
        };
        return styles[type] || 'bg-slate-50 text-slate-600';
    };

    const getStatusStyle = (status) => {
        const styles = {
            Approved: 'bg-green-50 text-green-600',
            Pending: 'bg-orange-50 text-orange-600',
            Rejected: 'bg-red-50 text-red-600'
        };
        return styles[status] || 'bg-slate-50 text-slate-600';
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
                    <h2 className="text-[32px] font-bold text-[#0F172A] dark:text-white tracking-tight">Leave Requests</h2>
                    <p className="text-[#64748B] dark:text-slate-400 text-sm mt-0.5 font-medium">Manage employee leave applications</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    {/* Search Bar matching image */}
                    <div className="relative w-full sm:w-[320px] group">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] dark:text-slate-500 group-focus-within:text-[#0DB29A] transition-colors" />
                        <input
                            type="text"
                            placeholder="Search employees..."
                            className="w-full pl-11 pr-4 py-2.5 bg-[#F1F5F9]/50 dark:bg-slate-800/50 border border-transparent dark:border-slate-700/50 rounded-[14px] text-sm focus:outline-none focus:ring-2 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 dark:text-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {user?.role === 'Employee' && (
                        <Link to="/leaves/add" className="flex items-center gap-2 px-6 py-2.5 bg-[#0DB29A] text-white rounded-xl text-sm font-bold hover:bg-[#0C9F89] shadow-lg shadow-[#0DB29A]/15 active:scale-95 transition-all w-full sm:w-auto justify-center">
                            <Plus size={20} /> Request Leave
                        </Link>
                    )}
                </div>
            </div>

            {/* Filter Tabs matching image */}
            <div className="flex flex-wrap items-center gap-2 bg-[#F1F5F9]/60 dark:bg-slate-800/60 p-1.5 rounded-2xl w-fit">
                {['All', 'Pending', 'Approved', 'Rejected'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === tab
                                ? 'bg-white dark:bg-slate-700 text-[#0F172A] dark:text-white shadow-sm'
                                : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                            }`}
                    >
                        {tab} <span className="ml-1 opacity-60">({counts[tab]})</span>
                    </button>
                ))}
            </div>

            {/* List Header Search */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-[rgb(var(--border))] shadow-sm space-y-8">
                <div className="relative w-full sm:w-[320px] group">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] dark:text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search by employee name..."
                        className="w-full pl-10 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium dark:text-white dark:placeholder:text-slate-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="space-y-6">
                    {filteredLeaves.map((leave) => (
                        <div key={leave.id} className="p-6 bg-[#F8FAFC]/50 dark:bg-slate-800/50 rounded-[2rem] border border-[#F1F5F9] dark:border-slate-700 hover:border-[#E2E8F0] dark:hover:border-slate-600 transition-all group">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-start gap-5">
                                    <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-700 flex-shrink-0 flex items-center justify-center text-[#475569] dark:text-slate-300 font-bold text-lg border-2 border-white dark:border-slate-600 shadow-sm overflow-hidden bg-cover bg-center" style={leave.Employee?.profile_picture_url ? { backgroundImage: `url(${leave.Employee.profile_picture_url})` } : {}}>
                                        {!leave.Employee?.profile_picture_url && `${leave.Employee?.first_name?.[0]}${leave.Employee?.last_name?.[0]}`}
                                    </div>
                                    <div className="space-y-1.5">
                                        <div className="flex items-center gap-3">
                                            <h4 className="text-[18px] font-bold text-[#0F172A] dark:text-white">{leave.Employee?.first_name} {leave.Employee?.last_name}</h4>
                                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${getLeaveTypeStyle(leave.leave_type)}`}>
                                                {leave.leave_type === 'Annual' ? 'Vacation' : leave.leave_type}
                                            </span>
                                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${getStatusStyle(leave.status)}`}>
                                                {leave.status}
                                            </span>
                                        </div>
                                        <p className="text-[#64748B] dark:text-slate-400 text-sm font-medium">{leave.reason}</p>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-[13px] text-[#94A3B8] dark:text-slate-500 font-bold">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar size={16} />
                                                <span>{leave.start_date} — {leave.end_date}</span>
                                            </div>
                                            <div className="w-1 h-1 bg-slate-300 rounded-full" />
                                            <span>{calculateDays(leave.start_date, leave.end_date)} days</span>
                                            <div className="w-1 h-1 bg-slate-300 rounded-full" />
                                            <span>Requested {formatDate(leave.createdAt)}</span>
                                        </div>
                                    </div>
                                </div>

                                {(user.role === 'Admin' || user.role === 'Manager') && leave.status === 'Pending' && (
                                    <div className="flex items-center gap-3 md:self-center">
                                        <button
                                            onClick={() => handleStatusUpdate(leave.id, 'Approved')}
                                            className="flex items-center gap-2 px-6 py-2.5 bg-[#0DB29A] text-white rounded-xl text-sm font-bold hover:bg-[#0C9F89] shadow-lg shadow-[#0DB29A]/15 active:scale-95 transition-all"
                                        >
                                            <Check size={18} /> Approve
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate(leave.id, 'Rejected')}
                                            className="flex items-center gap-2 px-6 py-2.5 bg-white text-[#F43F5E] border border-[#FEE2E2] rounded-xl text-sm font-bold hover:bg-red-50 active:scale-95 transition-all"
                                        >
                                            <X size={18} /> Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {filteredLeaves.length === 0 && (
                        <div className="py-20 text-center">
                            <div className="w-20 h-20 bg-[#F1F5F9] dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <ClipboardList className="text-[#94A3B8] dark:text-slate-500 w-10 h-10" />
                            </div>
                            <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">No records found</h3>
                            <p className="text-[#64748B] dark:text-slate-400 font-medium">Try adjusting your filters or search terms</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Leaves;
