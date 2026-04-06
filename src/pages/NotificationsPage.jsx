import React, { useState } from 'react';
import { GlassCard, GradientButton, Badge } from '../components/ui/index.jsx';
import { useAuth } from '../context/AuthContext';
import { mockNotifications } from '../utils/mockData.js';
import { Bell, Check, CheckCheck, Trash2 } from 'lucide-react';

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(mockNotifications);
  const [filter, setFilter] = useState('all');

  const filtered = notifs.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'read') return n.read;
    return true;
  });

  const markRead = (id) => setNotifs(ns => ns.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = () => setNotifs(ns => ns.map(n => ({ ...n, read: true })));
  const deleteNotif = (id) => setNotifs(ns => ns.filter(n => n.id !== id));

  const typeStyles = {
    success: { dot: 'bg-[#00D68F]', bg: 'rgba(0,214,143,0.05)', border: 'rgba(0,214,143,0.15)' },
    danger: { dot: 'bg-[#FF4B6E]', bg: 'rgba(255,75,110,0.05)', border: 'rgba(255,75,110,0.15)' },
    warning: { dot: 'bg-[#FFAA00]', bg: 'rgba(255,170,0,0.05)', border: 'rgba(255,170,0,0.15)' },
    info: { dot: 'bg-[#4D9EFF]', bg: 'rgba(77,158,255,0.05)', border: 'rgba(77,158,255,0.15)' },
  };

  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-white flex items-center gap-3">
              <Bell className="w-6 h-6 text-[#7B61FF]" />
              Notifications
              {unreadCount > 0 && (
                <span className="text-sm font-normal px-2 py-0.5 rounded-full bg-[#7B61FF] text-white">{unreadCount}</span>
              )}
            </h1>
            <p className="text-sm text-[#A0A3BD] mt-1">Stay updated on your property activities.</p>
          </div>
          {unreadCount > 0 && (
            <GradientButton size="sm" variant="outline" onClick={markAllRead}>
              <CheckCheck className="w-4 h-4" /> Mark All Read
            </GradientButton>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {[['all', 'All'], ['unread', 'Unread'], ['read', 'Read']].map(([v, l]) => (
            <button
              key={v}
              onClick={() => setFilter(v)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === v ? 'bg-[#7B61FF] text-white' : 'text-[#A0A3BD] hover:text-white hover:bg-white/5'}`}
            >{l}</button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Bell className="w-12 h-12 mx-auto text-[#A0A3BD]/30 mb-4" />
              <p className="text-[#A0A3BD]">No notifications here.</p>
            </div>
          ) : (
            filtered.map(n => {
              const ts = typeStyles[n.type] || typeStyles.info;
              return (
                <div
                  key={n.id}
                  className={`p-4 rounded-2xl transition-all group ${!n.read ? 'ring-1 ring-[rgba(123,97,255,0.2)]' : ''}`}
                  style={{ background: !n.read ? ts.bg : 'rgba(17,18,42,0.5)', border: `1px solid ${!n.read ? ts.border : 'rgba(255,255,255,0.06)'}` }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${ts.dot}`} />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className={`text-sm font-semibold ${!n.read ? 'text-white' : 'text-[#A0A3BD]'}`}>{n.title}</h3>
                          <p className="text-xs text-[#A0A3BD] mt-0.5">{n.message}</p>
                          <p className="text-xs text-[#A0A3BD]/50 mt-1">{n.time}</p>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                          {!n.read && (
                            <button onClick={() => markRead(n.id)} className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-[#A0A3BD] hover:text-white">
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button onClick={() => deleteNotif(n.id)} className="w-7 h-7 rounded-lg hover:bg-[#FF4B6E]/10 flex items-center justify-center text-[#A0A3BD] hover:text-[#FF4B6E]">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
