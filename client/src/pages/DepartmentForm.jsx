import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { useNavigate, useParams } from 'react-router-dom';
import { Building, AlignLeft, Save, ChevronLeft } from 'lucide-react';

const DepartmentForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [department, setDepartment] = useState({ name: '', description: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            const fetchDep = async () => {
                try {
                    const res = await api.get(`/departments/${id}`);
                    if (res.data.success) {
                        setDepartment(res.data.data);
                    }
                } catch (error) {
                    console.error('Error fetching department', error);
                }
            };
            fetchDep();
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (id) {
                await api.put(`/departments/${id}`, department);
            } else {
                await api.post('/departments', department);
            }
            navigate('/departments');
        } catch (error) {
            console.error(error);
            const errorMessage = error.response?.data?.error || "Error saving department";
            alert(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 pb-12">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/departments')} className="p-2 hover:bg-[#F1F5F9] rounded-xl transition-all">
                    <ChevronLeft size={24} className="text-[#64748B]" />
                </button>
                <div>
                    <h2 className="text-[28px] font-bold text-[#0F172A] dark:text-white tracking-tight">{id ? 'Edit Department' : 'Add Department'}</h2>
                    <p className="text-[#64748B] dark:text-slate-400 text-sm mt-0.5 font-medium">Define properties for the organizational unit</p>
                </div>
            </div>

            <div className="bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm relative overflow-hidden">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#0F172A] dark:text-white ml-1">Department Name</label>
                        <div className="relative group">
                            <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                            <input
                                type="text"
                                value={department.name}
                                onChange={(e) => setDepartment({ ...department, name: e.target.value })}
                                className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium dark:text-white"
                                placeholder="e.g. Engineering, Sales, Human Resources"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#0F172A] dark:text-white ml-1">Description</label>
                        <div className="relative group">
                            <AlignLeft className="absolute left-4 top-4 w-4 h-4 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                            <textarea
                                value={department.description}
                                onChange={(e) => setDepartment({ ...department, description: e.target.value })}
                                className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all min-h-[120px] font-medium dark:text-white"
                                placeholder="Briefly describe the department's responsibilities..."
                            ></textarea>
                        </div>
                    </div>

                    <div className="pt-8 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => navigate('/departments')}
                            className="px-8 py-3 bg-[#F1F5F9] text-[#64748B] rounded-2xl font-bold hover:bg-[#E2E8F0] transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-10 py-3 bg-[#0DB29A] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-[#0C9F89] shadow-lg shadow-[#0DB29A]/20 disabled:opacity-50 transition-all active:scale-95"
                        >
                            <Save size={18} />
                            {loading ? 'Saving...' : id ? 'Update Department' : 'Create Department'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DepartmentForm;
