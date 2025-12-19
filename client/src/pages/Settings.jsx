import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../context/ThemeContext';
import { User, Bell, Shield, Moon, Sun, Save } from 'lucide-react';

const Settings = () => {
    const { user } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [notifications, setNotifications] = useState(true);

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-[28px] font-bold text-[#0F172A] dark:text-white tracking-tight">Settings</h2>
                    <p className="text-[#64748B] dark:text-slate-400 text-sm mt-0.5 font-medium">Manage your account and preferences</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Profile Settings */}
                <div className="bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm space-y-6">
                    <div className="flex items-center gap-3 border-b border-[rgb(var(--border))] pb-4">
                        <User className="text-[#0DB29A]" size={20} />
                        <h3 className="font-bold text-[#0F172A] dark:text-white">Profile Information</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wider">Username</label>
                            <p className="text-[#0F172A] dark:text-white font-bold mt-1 text-lg">{user?.username || 'Admin User'}</p>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-[#94A3B8] uppercase tracking-wider">Role</label>
                            <p className="text-[#0DB29A] font-bold mt-1 uppercase tracking-widest text-xs bg-teal-50 dark:bg-teal-900/20 px-3 py-1 rounded-full inline-block">
                                {user?.role || 'Administrator'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Appearance Settings */}
                <div className="bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm space-y-6">
                    <div className="flex items-center gap-3 border-b border-[rgb(var(--border))] pb-4">
                        <Sun className="text-[#0DB29A]" size={20} />
                        <h3 className="font-bold text-[#0F172A] dark:text-white">Appearance</h3>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-[rgb(var(--background))] rounded-2xl border border-[rgb(var(--border))]">
                        <div className="flex items-center gap-3">
                            {theme === 'dark' ? <Moon size={18} className="text-slate-400" /> : <Sun size={18} className="text-amber-500" />}
                            <span className="font-bold text-[#0F172A] dark:text-white">Dark Mode</span>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className={`w-12 h-6 rounded-full transition-all duration-300 relative ${theme === 'dark' ? 'bg-[#0DB29A]' : 'bg-[#E2E8F0]'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${theme === 'dark' ? 'left-7' : 'left-1'}`}></div>
                        </button>
                    </div>
                    <p className="text-xs text-[#94A3B8] font-medium leading-relaxed">
                        Toggle between light and dark themes to reduce eye strain or save battery.
                    </p>
                </div>

                {/* Notification Settings */}
                <div className="bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm space-y-6">
                    <div className="flex items-center gap-3 border-b border-[rgb(var(--border))] pb-4">
                        <Bell className="text-[#0DB29A]" size={20} />
                        <h3 className="font-bold text-[#0F172A] dark:text-white">Notifications</h3>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-[rgb(var(--background))] rounded-2xl border border-[rgb(var(--border))]">
                        <span className="font-bold text-[#0F172A] dark:text-white">Enable Push Notifications</span>
                        <button
                            onClick={() => setNotifications(!notifications)}
                            className={`w-12 h-6 rounded-full transition-all duration-300 relative ${notifications ? 'bg-[#0DB29A]' : 'bg-[#E2E8F0]'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${notifications ? 'left-7' : 'left-1'}`}></div>
                        </button>
                    </div>
                </div>

                {/* Security Settings */}
                <div className="bg-[rgb(var(--card))] p-8 rounded-[2rem] border border-[rgb(var(--border))] shadow-sm space-y-6">
                    <div className="flex items-center gap-3 border-b border-[rgb(var(--border))] pb-4">
                        <Shield className="text-[#0DB29A]" size={20} />
                        <h3 className="font-bold text-[#0F172A] dark:text-white">Security</h3>
                    </div>

                    <button className="w-full py-3 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-xl text-sm font-bold text-[#0F172A] dark:text-white hover:bg-[#F1F5F9] transition-all">
                        Update Password
                    </button>
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button className="flex items-center gap-2 px-8 py-3 bg-[#0DB29A] text-white rounded-2xl text-sm font-bold hover:bg-[#0C9F89] shadow-lg shadow-[#0DB29A]/15 active:scale-95 transition-all">
                    <Save size={18} /> Save Settings
                </button>
            </div>
        </div>
    );
};

export default Settings;
