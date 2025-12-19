import React, { useState, useEffect } from 'react';
import api from '../utils/axios';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { User, Mail, Phone, Briefcase, Building, DollarSign, Calendar, Upload, ChevronLeft, Save } from 'lucide-react';

const EmployeeForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [departments, setDepartments] = useState([]);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        designation: '',
        department_id: '',
        salary: '',
        join_date: '',
        status: 'Active'
    });
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const res = await api.get('/departments');
                if (res.data.success) {
                    setDepartments(res.data.data);
                }
            } catch (error) {
                console.error('Error fetching departments', error);
            }
        };
        fetchDepartments();

        if (id) {
            const fetchEmployee = async () => {
                try {
                    const res = await api.get(`/employees/${id}`);
                    if (res.data.success) {
                        const employee = res.data.data;
                        setFormData({
                            ...employee,
                            join_date: employee.join_date ? employee.join_date.split('T')[0] : ''
                        });
                        if (employee.profile_picture_url) {
                            setImagePreview(`http://127.0.0.1:5000/${employee.profile_picture_url}`);
                        }
                    }
                } catch (error) {
                    console.error('Error fetching employee', error);
                }
            };
            fetchEmployee();
        }
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key] !== null && formData[key] !== undefined) data.append(key, formData[key]);
        });
        if (image) {
            data.append('image', image);
        }

        try {
            const config = { headers: { 'Content-Type': 'multipart/form-data' } };

            if (id) {
                await api.put(`/employees/${id}`, data, config);
            } else {
                await api.post('/employees', data, config);
            }
            navigate('/employees');
        } catch (error) {
            console.error('Error saving employee', error);
            alert("Error saving employee details");
        } finally {
            setLoading(false);
        }
    };

    const InputGroup = ({ label, name, type = "text", value, onChange, icon: Icon, required = false, options = null }) => (
        <div className="space-y-2">
            <label className="text-sm font-semibold text-[#0F172A] dark:text-white ml-1">{label}</label>
            <div className="relative group">
                <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                {options ? (
                    <select
                        name={name}
                        value={value}
                        onChange={onChange}
                        className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all appearance-none font-medium dark:text-white"
                        required={required}
                    >
                        <option value="">Select {label}</option>
                        {options.map(opt => (
                            <option key={opt.id || opt.value} value={opt.id || opt.value}>{opt.name || opt.label}</option>
                        ))}
                    </select>
                ) : (
                    <input
                        type={type}
                        name={name}
                        value={value}
                        onChange={onChange}
                        className="w-full pl-11 pr-4 py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium dark:text-white"
                        placeholder={`Enter ${label.toLowerCase()}`}
                        required={required}
                    />
                )}
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/employees')} className="p-2 hover:bg-[#F1F5F9] rounded-xl transition-all">
                        <ChevronLeft size={24} className="text-[#64748B]" />
                    </button>
                    <div>
                        <h2 className="text-[28px] font-bold text-[#0F172A] dark:text-white tracking-tight">{id ? 'Edit Employee' : 'Add Employee'}</h2>
                        <p className="text-[#64748B] dark:text-slate-400 text-sm mt-0.5 font-medium">Fill in the details below to {id ? 'update' : 'create'} an employee profile</p>
                    </div>
                </div>
            </div>

            <div className="bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm relative overflow-hidden">
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Profile Picture Upload */}
                    <div className="flex flex-col items-center justify-center p-8 bg-[#F8FAFC] dark:bg-slate-800/50 border-2 border-dashed border-[#E2E8F0] dark:border-slate-700 rounded-[2rem] relative group cursor-pointer hover:bg-teal-50/30 dark:hover:bg-teal-900/10 transition-all overflow-hidden">
                        {imagePreview ? (
                            <div className="relative w-32 h-32 mb-4 group-hover:scale-105 transition-transform duration-300">
                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-full border-4 border-white dark:border-slate-800 shadow-lg" />
                                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Upload size={24} className="text-white" />
                                </div>
                            </div>
                        ) : (
                            <div className="w-20 h-20 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 shadow-sm text-[#94A3B8] dark:text-slate-500 group-hover:text-[#0DB29A] transition-colors">
                                <Upload size={32} />
                            </div>
                        )}
                        <p className="text-sm font-bold text-[#0F172A] dark:text-white">{image ? image.name : 'Upload Profile Picture'}</p>
                        <p className="text-[11px] text-[#94A3B8] dark:text-slate-500 font-bold uppercase tracking-wider mt-1">PNG, JPG or JPEG (Max. 2MB)</p>
                        <input type="file" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <InputGroup label="First Name" name="first_name" value={formData.first_name} onChange={handleChange} icon={User} required />
                        <InputGroup label="Last Name" name="last_name" value={formData.last_name} onChange={handleChange} icon={User} required />
                        <InputGroup label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} icon={Mail} required />
                        <InputGroup label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} icon={Phone} />
                        <InputGroup label="Designation" name="designation" value={formData.designation} onChange={handleChange} icon={Briefcase} required />
                        <InputGroup label="Department" name="department_id" value={formData.department_id} onChange={handleChange} icon={Building} required options={departments} />
                        <InputGroup label="Monthly Salary ($)" name="salary" type="number" value={formData.salary} onChange={handleChange} icon={DollarSign} required />
                        <InputGroup label="Join Date" name="join_date" type="date" value={formData.join_date} onChange={handleChange} icon={Calendar} required />
                    </div>

                    <div className="pt-8 border-t border-[#F1F5F9] flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => navigate('/employees')}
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
                            {loading ? 'Saving...' : id ? 'Update Profile' : 'Create Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EmployeeForm;
