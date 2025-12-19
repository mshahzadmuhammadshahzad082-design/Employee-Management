import React, { useState } from 'react';
import api from '../utils/axios';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Calendar, AlignLeft, Send, ChevronLeft } from 'lucide-react';

const LeaveAdd = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        leave_type: 'Sick',
        start_date: '',
        end_date: '',
        reason: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/leaves/apply', formData);
            navigate('/leaves');
        } catch (error) {
            console.error(error);
            const errorMessage = error.response?.data?.error || "Error applying for leave";
            alert(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 pb-12">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/leaves')} className="p-2 hover:bg-[#F1F5F9] rounded-xl transition-all">
                    <ChevronLeft size={24} className="text-[#64748B]" />
                </button>
                <div>
                    <h2 className="text-[28px] font-bold text-[#0F172A] dark:text-white tracking-tight">Apply for Leave</h2>
                    <p className="text-[#64748B] dark:text-slate-400 text-sm mt-0.5 font-medium">Submit a request for temporary absence</p>
                </div>
            </div>

            <div className="bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm relative overflow-hidden">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#0F172A] dark:text-white ml-1">Leave Type</label>
                        <div className="relative group">
                            <ClipboardList className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                            <select
                                name="leave_type"
                                value={formData.leave_type}
                                onChange={handleChange}
                                className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all appearance-none font-medium dark:text-white"
                            >
                                <option value="Sick">Sick Leave</option>
                                <option value="Casual">Casual Leave</option>
                                <option value="Annual">Annual Leave</option>
                                <option value="Unpaid">Unpaid Leave</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-[#0F172A] dark:text-white ml-1">From Date</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                                <input
                                    type="date"
                                    name="start_date"
                                    value={formData.start_date}
                                    onChange={handleChange}
                                    className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium dark:text-white"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-[#0F172A] dark:text-white ml-1">To Date</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                                <input
                                    type="date"
                                    name="end_date"
                                    value={formData.end_date}
                                    onChange={handleChange}
                                    className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium dark:text-white"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#0F172A] dark:text-white ml-1">Reason for Leave</label>
                        <div className="relative group">
                            <AlignLeft className="absolute left-4 top-4 w-4 h-4 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                            <textarea
                                name="reason"
                                value={formData.reason}
                                onChange={handleChange}
                                className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all min-h-[120px] font-medium dark:text-white"
                                placeholder="Describe the reason for your leave request..."
                                required
                            ></textarea>
                        </div>
                    </div>

                    <div className="pt-8 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => navigate('/leaves')}
                            className="px-8 py-3 bg-[#F1F5F9] text-[#64748B] rounded-2xl font-bold hover:bg-[#E2E8F0] transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-10 py-3 bg-[#0DB29A] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-[#0C9F89] shadow-lg shadow-[#0DB29A]/20 disabled:opacity-50 transition-all active:scale-95"
                        >
                            <Send size={18} />
                            {loading ? 'Submitting...' : 'Submit Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LeaveAdd;
