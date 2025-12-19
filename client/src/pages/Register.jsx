import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import { Users, Mail, Lock, User, ArrowRight, Shield } from 'lucide-react';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Employee');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await register(username, email, password, role);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC] dark:bg-slate-950 p-6 relative overflow-hidden transition-colors duration-300">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-100/40 dark:bg-teal-900/20 rounded-full blur-[120px] opacity-50"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/40 dark:bg-blue-900/20 rounded-full blur-[120px] opacity-50"></div>
            </div>

            <div className="w-full max-w-[420px] animate-fade-in relative z-10">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-[#0DB29A] rounded-3xl mb-6 shadow-2xl shadow-[#0DB29A]/20 ring-4 ring-teal-50 dark:ring-teal-900/30">
                        <Users className="text-white w-10 h-10" />
                    </div>
                    <h1 className="text-[32px] font-bold text-[#0F172A] dark:text-white tracking-tight">Join the Portal</h1>
                    <p className="text-[#64748B] dark:text-slate-400 mt-2 text-sm font-medium">Create your educator or admin account</p>
                </div>

                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-white dark:border-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-[#0F172A] dark:text-white mb-2 px-1">Username</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#94A3B8] dark:text-slate-500 group-focus-within:text-[#0DB29A] transition-colors" />
                                <input
                                    type="text"
                                    placeholder="yourname"
                                    className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 dark:text-white"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-[#0F172A] mb-2 px-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                                <input
                                    type="email"
                                    placeholder="name@company.com"
                                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-[#E2E8F0] rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium placeholder:text-[#94A3B8]"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-[#0F172A] mb-2 px-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-[#E2E8F0] rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-medium"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-[#0F172A] mb-2 px-1">Role</label>
                            <div className="relative group">
                                <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#94A3B8] group-focus-within:text-[#0DB29A] transition-colors" />
                                <select
                                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-[#E2E8F0] rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all font-bold text-[#0F172A] appearance-none cursor-pointer"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    required
                                >
                                    <option value="Admin">Admin</option>
                                    <option value="Manager">Manager</option>
                                    <option value="Employee">Employee</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <ArrowRight size={16} className="rotate-90 text-[#94A3B8]" />
                                </div>
                            </div>
                        </div>

                        {error && (
                            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 animate-shake">
                                <div className="p-1.5 bg-red-500 rounded-full"></div>
                                <p className="text-xs font-bold text-red-600">{error}</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-4 bg-[#0DB29A] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#0C9F89] shadow-xl shadow-[#0DB29A]/20 active:scale-[0.98] transition-all group mt-2"
                        >
                            Create Account
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-[#F1F5F9] text-center">
                        <p className="text-[#64748B] text-sm font-medium">
                            Already have an account? {' '}
                            <Link to="/login" className="font-bold text-[#0DB29A] hover:underline">Log in here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
