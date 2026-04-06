import React, { useState } from 'react';
import { GlassCard, GradientButton, Badge } from '../components/ui/index.jsx';
import { mockFraudAlerts } from '../utils/mockData.js';
import { AlertTriangle, Shield, CheckCircle, Clock, Filter } from 'lucide-react';

const severityColors = {
  High: { badge: 'danger', glow: 'rgba(255,75,110,0.15)', border: 'rgba(255,75,110,0.3)', dot: '#FF4B6E' },
  Medium: { badge: 'warning', glow: 'rgba(255,170,0,0.1)', border: 'rgba(255,170,0,0.3)', dot: '#FFAA00' },
  Low: { badge: 'blue', glow: 'rgba(77,158,255,0.1)', border: 'rgba(77,158,255,0.3)', dot: '#4D9EFF' },
};

const statusIcon = {
  'Under Review': <Clock className="w-4 h-4 text-[#FFAA00]" />,
  'Investigating': <AlertTriangle className="w-4 h-4 text-[#4D9EFF]" />,
  'Resolved': <CheckCircle className="w-4 h-4 text-[#00D68F]" />,
};

export default function FraudAlertsPage() {
  const [filter, setFilter] = useState('All');
  const [alerts, setAlerts] = useState(mockFraudAlerts);

  const filtered = filter === 'All' ? alerts : alerts.filter(a => a.severity === filter || a.status === filter);

  const resolve = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'Resolved' } : a));
  };

  const stats = {
    total: alerts.length,
    high: alerts.filter(a => a.severity === 'High' && a.status !== 'Resolved').length,
    investigating: alerts.filter(a => a.status === 'Investigating').length,
    resolved: alerts.filter(a => a.status === 'Resolved').length,
  };

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      {/* Background red glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-[#FF4B6E]/5 blur-[80px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-white mb-1 flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-[#FF4B6E]" />
            Fraud <span className="gradient-text">Alert</span> Center
          </h1>
          <p className="text-sm text-[#A0A3BD]">AI-powered fraud detection and case management.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <GlassCard className="p-4 text-center">
            <p className="text-2xl font-black text-white">{stats.total}</p>
            <p className="text-xs text-[#A0A3BD]">Total Alerts</p>
          </GlassCard>
          <GlassCard className="p-4 text-center" style={{ border: '1px solid rgba(255,75,110,0.2)' }}>
            <p className="text-2xl font-black text-[#FF4B6E]">{stats.high}</p>
            <p className="text-xs text-[#A0A3BD]">High Severity</p>
          </GlassCard>
          <GlassCard className="p-4 text-center" style={{ border: '1px solid rgba(77,158,255,0.2)' }}>
            <p className="text-2xl font-black text-[#4D9EFF]">{stats.investigating}</p>
            <p className="text-xs text-[#A0A3BD]">Investigating</p>
          </GlassCard>
          <GlassCard className="p-4 text-center" style={{ border: '1px solid rgba(0,214,143,0.2)' }}>
            <p className="text-2xl font-black text-[#00D68F]">{stats.resolved}</p>
            <p className="text-xs text-[#A0A3BD]">Resolved</p>
          </GlassCard>
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap mb-6">
          {['All', 'High', 'Medium', 'Low', 'Under Review', 'Investigating', 'Resolved'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === f ? 'bg-[#7B61FF] text-white' : 'text-[#A0A3BD] hover:text-white border border-[rgba(255,255,255,0.08)] hover:border-[#7B61FF]/40'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Alert Cards */}
        <div className="space-y-4">
          {filtered.map(alert => {
            const sc = severityColors[alert.severity];
            const resolved = alert.status === 'Resolved';
            return (
              <div
                key={alert.id}
                className="rounded-2xl p-5 transition-all duration-300"
                style={{
                  background: resolved ? 'rgba(17,18,42,0.8)' : sc.glow,
                  border: `1px solid ${resolved ? 'rgba(255,255,255,0.08)' : sc.border}`,
                  boxShadow: resolved ? 'none' : `0 0 25px ${sc.glow}`,
                  backdropFilter: 'blur(16px)',
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    {/* Severity dot */}
                    <div
                      className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0"
                      style={{ background: sc.dot, boxShadow: resolved ? 'none' : `0 0 10px ${sc.dot}` }}
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-bold text-white text-sm">{alert.type}</h3>
                        <Badge variant={sc.badge}>{alert.severity}</Badge>
                        <div className="flex items-center gap-1 text-xs text-[#A0A3BD]">
                          {statusIcon[alert.status]}
                          <span>{alert.status}</span>
                        </div>
                      </div>
                      <p className="text-sm text-[#A0A3BD] leading-relaxed mb-2">{alert.description}</p>
                      <div className="flex items-center gap-4 text-xs text-[#A0A3BD]">
                        <span className="font-mono text-[#7B61FF]">{alert.propertyId}</span>
                        <span>ID: {alert.id}</span>
                        <span>Reported: {alert.reportedAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!resolved && (
                      <>
                        <GradientButton size="sm" variant="outline">Investigate</GradientButton>
                        <GradientButton
                          size="sm"
                          onClick={() => resolve(alert.id)}
                          style={{ background: 'linear-gradient(135deg, #00D68F, #00B376)' }}
                        >
                          <CheckCircle className="w-3.5 h-3.5" /> Resolve
                        </GradientButton>
                      </>
                    )}
                    {resolved && (
                      <Badge variant="success">✓ Resolved</Badge>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Shield className="w-12 h-12 mx-auto text-[#00D68F] mb-4" />
            <h3 className="font-bold text-white mb-2">No alerts matching this filter</h3>
            <p className="text-sm text-[#A0A3BD]">Great job! System is secure.</p>
          </div>
        )}
      </div>
    </div>
  );
}
