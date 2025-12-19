import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { useAuth } from '../hooks/useAuth';
import { Clock, CheckCircle, Search, Play, Square, Calendar, User, ArrowRight } from 'lucide-react';

const Attendance = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const { user } = useAuth();

    const fetchAttendance = async () => {
        try {
            const res = await api.get('/attendance');
            if (res.data.success) {
                setAttendance(res.data.data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAttendance();
    }, []);

    const handleCheckIn = async () => {
        try {
            await api.post('/attendance/check-in', { notes: "Checked in from portal" });
            fetchAttendance();
            alert("Checked In Successfully!");
        } catch (error) {
            alert(error.response?.data?.error || "Error checking in");
        }
    };

    const handleCheckOut = async () => {
        try {
            await api.post('/attendance/check-out');
            fetchAttendance();
            alert("Checked Out Successfully!");
        } catch (error) {
            alert(error.response?.data?.error || "Error checking out");
        }
    };

    const formatTime = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    const getCurrentDate = () => {
        return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    };

    const filteredAttendance = attendance.filter(record =>
        record.Employee?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.Employee?.last_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0DB29A]"></div>
        </div>
    );

    return (
        <div className="space-y-8 pb-10">
            {/* Header with Search */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                    <h2 className="text-[32px] font-bold text-[#0F172A] dark:text-white tracking-tight">Attendance</h2>
                    <p className="text-[#64748B] dark:text-slate-400 text-sm mt-0.5 font-medium">Track employee attendance</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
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
                </div>
            </div>

            {/* Check In / Check Out Cards - Only for Employee and Manager */}
            {user?.role !== 'Admin' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Check In Card */}
                    <div className="bg-[#E7F7F1]/60 dark:bg-teal-900/20 p-8 rounded-[2.5rem] border border-white dark:border-teal-900/30 shadow-sm flex items-center justify-between">
                        <div>
                            <h3 className="text-[20px] font-bold text-[#0F172A] dark:text-white">Check In</h3>
                            <p className="text-[#64748B] dark:text-slate-400 text-sm mt-1 font-medium">{getCurrentDate()}</p>
                        </div>
                        <button
                            onClick={handleCheckIn}
                            className="flex items-center gap-2 px-6 py-3 bg-[#0DB29A] text-white rounded-xl font-bold shadow-lg shadow-[#0DB29A]/20 hover:bg-[#0C9F89] transition-all active:scale-95"
                        >
                            <ArrowRight size={20} className="rotate-[-45deg]" /> Check In Now
                        </button>
                    </div>

                    {/* Check Out Card */}
                    <div className="bg-[#EBF5FF]/60 dark:bg-blue-900/20 p-8 rounded-[2.5rem] border border-white dark:border-blue-900/30 shadow-sm flex items-center justify-between">
                        <div>
                            <h3 className="text-[20px] font-bold text-[#0F172A] dark:text-white">Check Out</h3>
                            <p className="text-[#64748B] dark:text-slate-400 text-sm mt-1 font-medium">End your workday</p>
                        </div>
                        <button
                            onClick={handleCheckOut}
                            className="flex items-center gap-2 px-6 py-3 bg-[#2D89FF] text-white rounded-xl font-bold shadow-lg shadow-[#2D89FF]/20 hover:bg-[#1E74E0] transition-all active:scale-95"
                        >
                            <ArrowRight size={20} className="rotate-45" /> Check Out Now
                        </button>
                    </div>
                </div>
            )}

            {/* Table Section */}
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-[rgb(var(--border))] shadow-sm overflow-hidden">
                <div className="p-8 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                        <Calendar className="text-[#94A3B8] dark:text-slate-500" size={20} />
                        <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">Today's Attendance</h3>
                    </div>
                    <div className="relative w-full sm:w-[260px] group">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] dark:text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search employees..."
                            className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all dark:text-white dark:placeholder:text-slate-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto px-6 pb-6">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-[#F1F5F9] dark:border-slate-800">
                                <th className="px-6 py-4 text-[13px] font-bold text-[#94A3B8] dark:text-slate-500 uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-4 text-[13px] font-bold text-[#94A3B8] dark:text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-[13px] font-bold text-[#94A3B8] dark:text-slate-500 uppercase tracking-wider text-center">Check In</th>
                                <th className="px-6 py-4 text-[13px] font-bold text-[#94A3B8] dark:text-slate-500 uppercase tracking-wider text-center">Check Out</th>
                                <th className="px-6 py-4 text-[13px] font-bold text-[#94A3B8] dark:text-slate-500 uppercase tracking-wider text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F8FAFC] dark:divide-slate-800">
                            {filteredAttendance.map((rec) => (
                                <tr key={rec.id} className="hover:bg-[#F8FAFC] dark:hover:bg-slate-800/50 transition-colors group">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[#475569] dark:text-slate-400 font-bold text-xs border border-white dark:border-slate-700 shadow-sm">
                                                {rec.Employee?.first_name?.[0]}{rec.Employee?.last_name?.[0]}
                                            </div>
                                            <span className="font-bold text-[#1E293B] dark:text-white">{rec.Employee?.first_name} {rec.Employee?.last_name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-[#64748B] dark:text-slate-400 font-medium text-sm tracking-tight">{rec.date}</span>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <div className="flex items-center justify-center gap-2 text-[#0DB29A] font-bold text-sm">
                                            <Clock size={14} className="opacity-70" />
                                            {formatTime(rec.check_in_time)}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <div className="flex items-center justify-center gap-2 text-[#2D89FF] font-bold text-sm">
                                            <Clock size={14} className="opacity-70" />
                                            {formatTime(rec.check_out_time)}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center">
                                        <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${rec.status === 'Present'
                                            ? 'bg-teal-50 text-teal-600'
                                            : rec.status === 'Late'
                                                ? 'bg-orange-50 text-orange-600'
                                                : 'bg-red-50 text-red-600'
                                            }`}>
                                            {rec.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredAttendance.length === 0 && (
                        <div className="py-24 text-center">
                            <div className="w-20 h-20 bg-[#F1F5F9] dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Clock className="text-[#94A3B8] dark:text-slate-500 w-10 h-10" />
                            </div>
                            <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">No records for today</h3>
                            <p className="text-[#64748B] dark:text-slate-400 font-medium">Wait for employees to check in or adjust your filter</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Attendance;
