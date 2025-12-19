import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
    LayoutDashboard,
    Users,
    Building,
    Calendar,
    ClipboardList,
    LogOut,
    Search,
    Bell,
    Settings,
    ChevronLeft,
    ChevronDown
} from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = React.useState('');
    const [showNotifications, setShowNotifications] = React.useState(false);
    const [notifications, setNotifications] = React.useState([
        { id: 1, title: 'New Employee Added', time: '2 mins ago' },
        { id: 2, title: 'Leave Request Approved', time: '1 hour ago' },
        { id: 3, title: 'System Security Update', time: 'Yesterday' }
    ]);

    const removeNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    // Role-based navigation items
    const navItems = user?.role === 'Employee'
        ? [
            { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
            { path: '/attendance', icon: Calendar, label: 'Attendance' },
            { path: '/leaves', icon: ClipboardList, label: 'Leave Requests' },
        ]
        : [
            { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
            { path: '/employees', icon: Users, label: 'Employees' },
            { path: '/departments', icon: Building, label: 'Departments' },
            { path: '/attendance', icon: Calendar, label: 'Attendance' },
            { path: '/leaves', icon: ClipboardList, label: 'Leave Requests' },
        ];

    const handleSearch = (e) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            navigate(`/employees?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
        }
    };

    return (
        <div className="flex h-screen bg-[#F8FAFC] dark:bg-slate-950 transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-72 bg-white dark:bg-slate-900 border-r border-[#E2E8F0] dark:border-slate-800 flex flex-col z-20 transition-colors">
                <div className="p-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0DB29A] rounded-xl flex items-center justify-center shadow-lg shadow-[#0DB29A]/20">
                            <Users className="text-white w-6 h-6" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">Employee Management</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive(item.path)
                                ? 'bg-teal-50 text-[#0DB29A] font-bold shadow-sm border border-teal-100/50'
                                : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                                }`}
                        >
                            <item.icon size={20} className={isActive(item.path) ? 'text-[#0DB29A]' : 'text-[#94A3B8] group-hover:text-[#0F172A]'} />
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-[#E2E8F0]">
                    <div className="space-y-1 mb-4">
                        <Link
                            to="/settings"
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive('/settings')
                                ? 'bg-teal-50 text-[#0DB29A] font-bold shadow-sm border border-teal-100/50'
                                : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'}`}
                        >
                            <Settings size={20} className={isActive('/settings') ? 'text-[#0DB29A]' : 'text-[#94A3B8]'} />
                            <span>Settings</span>
                        </Link>
                    </div>

                    <div className="p-4 bg-[#F8FAFC] rounded-2xl flex items-center gap-3 border border-slate-100">
                        <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-[#0DB29A] font-bold border-2 border-white shadow-sm">
                            {user?.username?.[0] || 'A'}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-[13px] font-bold text-[#0F172A] truncate">{user?.username || 'Admin User'}</p>
                            <p className="text-[11px] text-[#94A3B8] truncate font-bold uppercase tracking-wider">{user?.role || 'Administrator'}</p>
                        </div>
                        <button onClick={handleLogout} className="p-2 text-[#94A3B8] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-[#E2E8F0] dark:border-slate-800 px-8 flex items-center sticky top-0 z-20 transition-colors">
                    <div className="flex-1 hidden md:flex items-center justify-center">
                        <div className="relative w-full max-w-md">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search employees..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleSearch}
                                className="w-full pl-11 pr-4 py-2 bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-[#0DB29A]/10 focus:border-[#0DB29A] transition-all placeholder:text-[#94A3B8] placeholder:font-medium dark:text-white"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4 ml-auto">
                        <div className="relative">
                            <div
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="relative p-2.5 text-[#64748B] hover:bg-[#F8FAFC] dark:hover:bg-slate-800 border border-transparent hover:border-[#E2E8F0] dark:hover:border-slate-700 rounded-xl transition-all cursor-pointer group"
                            >
                                {notifications.length > 0 && (
                                    <span className="absolute top-1 right-1 w-5 h-5 bg-[#EF4444] text-white text-[10px] font-bold flex items-center justify-center rounded-full border-[3px] border-white dark:border-slate-900 shadow-sm animate-pulse">
                                        {notifications.length}
                                    </span>
                                )}
                            </div>

                            {showNotifications && (
                                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-2xl shadow-xl z-50 animate-fade-in overflow-hidden">
                                    <div className="p-4 border-b border-[#F1F5F9] dark:border-slate-700 flex items-center justify-between">
                                        <h4 className="font-bold text-[#0F172A] dark:text-white">Notifications</h4>
                                        {notifications.length > 0 && (
                                            <span className="text-[10px] bg-[#0DB29A]/10 text-[#0DB29A] px-2 py-0.5 rounded-full font-bold">{notifications.length} NEW</span>
                                        )}
                                    </div>
                                    <div className="max-h-[300px] overflow-y-auto">
                                        {notifications.length > 0 ? (
                                            notifications.map((n) => (
                                                <div
                                                    key={n.id}
                                                    onClick={() => removeNotification(n.id)}
                                                    className="p-4 hover:bg-[#F8FAFC] dark:hover:bg-slate-900/50 cursor-pointer border-b border-[#F1F5F9] dark:border-slate-700 last:border-0 transition-colors group/item"
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <p className="text-sm font-bold text-[#0F172A] dark:text-white">{n.title}</p>
                                                        <span className="text-[10px] text-slate-400 group-hover/item:text-[#0DB29A] transition-colors font-bold uppercase">Clear</span>
                                                    </div>
                                                    <p className="text-xs text-[#94A3B8] mt-1">{n.time}</p>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-8 text-center">
                                                <Bell size={32} className="mx-auto text-slate-200 mb-2" />
                                                <p className="text-sm font-medium text-slate-400">All caught up!</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-3 text-center border-t border-[#F1F5F9] dark:border-slate-700">
                                        <button className="text-xs font-bold text-[#0DB29A] hover:underline">View All Notifications</button>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="h-8 w-px bg-[#E2E8F0] dark:bg-slate-800 mx-1"></div>
                        <div className="flex items-center gap-3 py-1 px-1 rounded-xl transition-all cursor-pointer">
                            <div className="text-right hidden sm:block">
                                <p className="text-[13px] font-bold text-[#0F172A] dark:text-white leading-tight">{user?.username || 'Admin User'}</p>
                                <p className="text-[11px] text-[#94A3B8] font-bold uppercase tracking-wider leading-tight">{user?.role || 'Administrator'}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
                                <img src={`https://ui-avatars.com/api/?name=${user?.username || 'Admin'}&background=0DB29A&color=fff&bold=true`} alt="profile" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-8">
                    <div className="animate-fade-in">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
