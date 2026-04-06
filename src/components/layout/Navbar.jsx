import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockNotifications } from '../../utils/mockData';
import {
  Home, Building2, FileText, Shield, Bell, User,
  ChevronDown, LogOut, Menu, X, BarChart3, AlertTriangle,
  ArrowLeftRight, Search, Settings, Link as LinkIcon
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: Home, roles: ['admin', 'registrar', 'citizen'] },
  { label: 'Properties', href: '/properties', icon: Building2, roles: ['admin', 'registrar', 'citizen'] },
  { label: 'Transfers', href: '/transfer', icon: ArrowLeftRight, roles: ['admin', 'registrar', 'citizen'] },
  { label: 'Documents', href: '/documents', icon: FileText, roles: ['admin', 'registrar', 'citizen'] },
  { label: 'Verify', href: '/verify', icon: Shield, roles: ['admin', 'registrar', 'citizen'] },
  { label: 'Fraud Alerts', href: '/fraud-alerts', icon: AlertTriangle, roles: ['admin', 'registrar'] },
];

const roleBadgeColors = {
  admin: 'badge-danger',
  registrar: 'badge-warning',
  citizen: 'badge-blue',
};

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(mockNotifications.filter(n => !n.read).length);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filteredNav = navItems.filter(item => !user || item.roles.includes(user.role));
  const isActive = (href) => location.pathname === href || location.pathname.startsWith(href + '/');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40">
      <div
        className="m-3 rounded-2xl border border-[rgba(255,255,255,0.08)]"
        style={{
          background: 'rgba(11,11,31,0.8)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-white font-bold text-sm glow-purple animate-pulse-glow">
              ⛓
            </div>
            <span className="text-lg font-bold">
              <span className="gradient-text">Land</span>
              <span className="text-white">Chain</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          {isAuthenticated && (
            <div className="hidden lg:flex items-center gap-1">
              {filteredNav.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200
                      ${active
                        ? 'bg-[#7B61FF]/15 text-[#7B61FF] border border-[#7B61FF]/30'
                        : 'text-[#A0A3BD] hover:text-white hover:bg-white/5'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                {/* Notifications */}
                <div ref={notifRef} className="relative">
                  <button
                    onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                    className="relative w-9 h-9 rounded-xl flex items-center justify-center text-[#A0A3BD] hover:text-white hover:bg-white/5 transition-all"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-[#FF4B6E] rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {notifOpen && (
                    <div className="absolute right-0 top-12 w-80 glass-card border border-[rgba(255,255,255,0.12)] shadow-2xl animate-slide-up z-50">
                      <div className="px-4 py-3 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between">
                        <span className="font-semibold text-sm">Notifications</span>
                        <button onClick={() => { setUnreadCount(0); }} className="text-xs text-[#7B61FF] hover:underline">Mark all read</button>
                      </div>
                      <div className="max-h-72 overflow-y-auto">
                        {mockNotifications.map((n) => (
                          <div key={n.id} className={`px-4 py-3 border-b border-[rgba(255,255,255,0.04)] hover:bg-white/5 transition-colors cursor-pointer ${!n.read ? 'bg-[#7B61FF]/5' : ''}`}>
                            <div className="flex items-start gap-3">
                              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0
                                ${n.type === 'success' ? 'bg-[#00D68F]' : n.type === 'danger' ? 'bg-[#FF4B6E]' : n.type === 'warning' ? 'bg-[#FFAA00]' : 'bg-[#4D9EFF]'}
                              `} />
                              <div>
                                <p className="text-sm font-medium text-white">{n.title}</p>
                                <p className="text-xs text-[#A0A3BD] mt-0.5">{n.message}</p>
                                <p className="text-xs text-[#A0A3BD]/60 mt-1">{n.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="px-4 py-3">
                        <Link to="/notifications" className="text-xs text-[#7B61FF] hover:underline block text-center" onClick={() => setNotifOpen(false)}>
                          View all notifications →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile */}
                <div ref={profileRef} className="relative">
                  <button
                    onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-white/5 transition-all"
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-white text-xs font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="hidden md:flex flex-col items-start">
                      <span className="text-sm font-medium text-white leading-none">{user?.name?.split(' ')[0]}</span>
                      <span className={`badge ${roleBadgeColors[user?.role]} text-[9px] mt-0.5`}>{user?.role}</span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-[#A0A3BD]" />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 top-12 w-56 glass-card border border-[rgba(255,255,255,0.12)] shadow-2xl animate-slide-up z-50">
                      <div className="px-4 py-3 border-b border-[rgba(255,255,255,0.08)]">
                        <p className="text-sm font-semibold text-white">{user?.name}</p>
                        <p className="text-xs text-[#A0A3BD] mt-0.5">{user?.email}</p>
                      </div>
                      <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-[#A0A3BD] hover:text-white hover:bg-white/5 transition-colors">
                        <User className="w-4 h-4" /> Profile
                      </Link>
                      <Link to="/notifications" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-[#A0A3BD] hover:text-white hover:bg-white/5 transition-colors">
                        <Bell className="w-4 h-4" /> Notifications
                      </Link>
                      <div className="border-t border-[rgba(255,255,255,0.08)]">
                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#FF4B6E] hover:bg-[#FF4B6E]/10 transition-colors">
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile menu toggle */}
                <button
                  className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center text-[#A0A3BD] hover:text-white hover:bg-white/5 transition-all"
                  onClick={() => setMobileOpen(!mobileOpen)}
                >
                  {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth" className="text-sm text-[#A0A3BD] hover:text-white px-4 py-2 rounded-xl transition-colors">Sign In</Link>
                <Link to="/auth" className="btn-gradient px-5 py-2 text-sm rounded-xl font-semibold">Get Started</Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && isAuthenticated && (
          <div className="lg:hidden border-t border-[rgba(255,255,255,0.08)] px-4 pb-4 pt-2">
            {filteredNav.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all mb-1
                    ${active ? 'bg-[#7B61FF]/15 text-[#7B61FF]' : 'text-[#A0A3BD] hover:text-white hover:bg-white/5'}
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
