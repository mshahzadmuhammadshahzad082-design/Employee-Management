import React, { useEffect, useState } from 'react';
import api from '../utils/axios';
import {
    Users,
    Building,
    FileText,
    CheckCircle,
    Clock,
    TrendingUp,
    Calendar,
    Sun,
    Moon
} from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [stats, setStats] = useState({
        totalEmployees: 0,
        totalDepartments: 0,
        pendingLeaves: 0,
        employeesPresent: 0
    });
    const [loading, setLoading] = useState(true);

    const attendanceData = [
        { name: 'Mon', present: 65, late: 5 },
        { name: 'Tue', present: 70, late: 3 },
        { name: 'Wed', present: 68, late: 8 },
        { name: 'Thu', present: 72, late: 2 },
        { name: 'Fri', present: 60, late: 12 },
    ];

    const departmentData = [
        { name: 'Engineering', value: 40 },
        { name: 'Sales', value: 30 },
        { name: 'Marketing', value: 20 },
        { name: 'Finance', value: 10 },
    ];

    const COLORS = ['#0DB29A', '#06B6D4', '#F59E0B', '#10B981'];

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/dashboard/summary');
                if (res.data.success) {
                    setStats(res.data.data);
                }
            } catch (error) {
                console.error('Error fetching dashboard stats', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0DB29A]"></div>
        </div>
    );

    const StatCard = ({ title, value, icon: Icon, color, trend, trendLabel, bgColor, link }) => (
        <Link to={link || '#'} className={`p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 ${bgColor || 'bg-[rgb(var(--card))]'} hover:-translate-y-1 block`}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-[#64748B] dark:text-slate-400 text-sm font-bold mb-1">{title}</p>
                    <h3 className="text-[32px] font-bold text-[#0F172A] dark:text-white tracking-tight">{value}</h3>
                </div>
                <div className={`p-3 rounded-2xl ${color} bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700`}>
                    <Icon size={24} />
                </div>
            </div>
            {trend && (
                <div className="flex items-center gap-2 mt-4">
                    <span className="flex items-center text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        <TrendingUp size={12} className="mr-1" /> {trend}
                    </span>
                    <span className="text-xs text-[#94A3B8] dark:text-slate-500 font-medium">{trendLabel}</span>
                </div>
            )}
        </Link>
    );

    return (
        <div className="space-y-8 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-[28px] font-bold text-[#0F172A] dark:text-white tracking-tight">Dashboard</h1>
                    <p className="text-[#64748B] dark:text-slate-400 font-medium">Welcome back, {user?.username || 'Admin'}</p>
                </div>
                <button
                    onClick={toggleTheme}
                    className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-95 group"
                    title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                >
                    {theme === 'light' ? (
                        <Moon className="w-5 h-5 text-slate-600 group-hover:text-[#0DB29A] transition-colors" />
                    ) : (
                        <Sun className="w-5 h-5 text-amber-400 group-hover:text-amber-300 transition-colors" />
                    )}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Employees"
                    value={stats.totalEmployees || 78}
                    icon={Users}
                    color="text-[#0DB29A]"
                    link="/employees"
                    trend="+5.2%"
                    trendLabel="vs last month"
                />
                <StatCard
                    title="Present Today"
                    value={stats.employeesPresent || 65}
                    icon={CheckCircle}
                    color="text-emerald-600"
                    link="/attendance"
                />
                <StatCard
                    title="Late Today"
                    value="6"
                    icon={Clock}
                    color="text-amber-600"
                    link="/attendance"
                />
                <StatCard
                    title="Pending Leaves"
                    value={stats.pendingLeaves || 4}
                    icon={Calendar}
                    color="text-sky-600"
                    link="/leaves"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
                <div className="lg:col-span-4 bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">Weekly Attendance</h3>
                            <p className="text-sm text-[#64748B] dark:text-slate-400 font-medium">Overview of this week's attendance</p>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={attendanceData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#334155' : '#F1F5F9'} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: theme === 'dark' ? '#94A3B8' : '#64748B', fontSize: 12, fontWeight: 500 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: theme === 'dark' ? '#94A3B8' : '#64748B', fontSize: 12, fontWeight: 500 }} />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '16px',
                                        backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                                        border: 'none',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                        fontWeight: 600,
                                        color: theme === 'dark' ? '#FFFFFF' : '#0F172A'
                                    }}
                                    itemStyle={{ color: theme === 'dark' ? '#FFFFFF' : '#0F172A' }}
                                    cursor={{ fill: theme === 'dark' ? '#0F172A' : '#F8FAFC' }}
                                />
                                <Bar dataKey="present" fill="#0DB29A" radius={[6, 6, 0, 0]} barSize={24} />
                                <Bar dataKey="late" fill="#F59E0B" radius={[6, 6, 0, 0]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="lg:col-span-3 bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm">
                    <div className="mb-8">
                        <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">Employees by Department</h3>
                        <p className="text-sm text-[#64748B] dark:text-slate-400 font-medium">Distribution across departments</p>
                    </div>
                    <div className="h-[300px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={departmentData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={75}
                                    outerRadius={95}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {departmentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '16px',
                                        backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                                        border: 'none',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                        fontWeight: 600,
                                        color: theme === 'dark' ? '#FFFFFF' : '#0F172A'
                                    }}
                                    itemStyle={{ color: theme === 'dark' ? '#FFFFFF' : '#0F172A' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-[40%] text-center pointer-events-none">
                            <span className="text-3xl font-bold text-[#0F172A] dark:text-white">158</span>
                            <p className="text-xs text-[#64748B] dark:text-slate-400 font-bold">Total</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
