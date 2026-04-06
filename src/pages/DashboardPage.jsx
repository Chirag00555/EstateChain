import React from 'react';
import { useAuth } from '../context/AuthContext';
import { GlassCard, StatCard, GradientButton, Badge, DataTable, EmptyState } from '../components/ui/index.jsx';
import { mockProperties, mockTransactions, mockStats, mockNotifications, mockFraudAlerts } from '../utils/mockData.js';
import { Building2, TrendingUp, AlertTriangle, Users, CheckCircle, Clock, ArrowRight, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const chartData = [
  { month: 'Oct', registrations: 820, transfers: 240 },
  { month: 'Nov', registrations: 932, transfers: 310 },
  { month: 'Dec', registrations: 780, transfers: 290 },
  { month: 'Jan', registrations: 1120, transfers: 380 },
  { month: 'Feb', registrations: 980, transfers: 420 },
  { month: 'Mar', registrations: 1350, transfers: 510 },
  { month: 'Apr', registrations: 1180, transfers: 460 },
];

const statusBadge = (status) => {
  const map = { Verified: 'success', Pending: 'warning', Disputed: 'danger' };
  return <Badge variant={map[status] || 'purple'}>{status}</Badge>;
};

const txStatusBadge = (status) => {
  const map = { Confirmed: 'success', Pending: 'warning', Failed: 'danger' };
  return <Badge variant={map[status] || 'purple'}>{status}</Badge>;
};

// ──── Admin Dashboard ────
function AdminDashboard() {
  const propColumns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'title', label: 'Property', sortable: true },
    { key: 'type', label: 'Type', sortable: true },
    { key: 'owner', label: 'Owner' },
    { key: 'status', label: 'Status', render: (v) => statusBadge(v) },
    { key: 'id', label: 'Action', render: (v) => (
      <Link to={`/properties/${v}`} className="text-[#7B61FF] hover:underline text-xs">View →</Link>
    )},
  ];

  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="🏠" label="Total Properties" value={mockStats.totalProperties.toLocaleString()} change="12.3%" changeType="up" color="purple" />
        <StatCard icon="✅" label="Verified" value={mockStats.verifiedProperties.toLocaleString()} change="8.1%" changeType="up" color="success" />
        <StatCard icon="⏳" label="Pending" value={mockStats.pendingApprovals} change="3 new" changeType="up" color="warning" />
        <StatCard icon="🚨" label="Fraud Alerts" value={mockStats.fraudAlerts} change="2 critical" changeType="up" color="danger" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <StatCard icon="💰" label="Transactions" value={mockStats.totalTransactions.toLocaleString()} change="5.2%" changeType="up" color="blue" />
        <StatCard icon="👥" label="Citizens" value={mockStats.citizens.toLocaleString()} change="2.8%" changeType="up" color="purple" />
      </div>

      {/* Charts */}
      <GlassCard className="p-6">
        <h3 className="font-bold text-white mb-1">Registration & Transfer Trends</h3>
        <p className="text-xs text-[#A0A3BD] mb-6">Last 7 months activity</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="reg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7B61FF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7B61FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="trans" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4D9EFF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4D9EFF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" stroke="#A0A3BD" tick={{ fontSize: 11 }} />
            <YAxis stroke="#A0A3BD" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ background: '#11122A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#fff' }} />
            <Area type="monotone" dataKey="registrations" stroke="#7B61FF" fill="url(#reg)" strokeWidth={2} name="Registrations" />
            <Area type="monotone" dataKey="transfers" stroke="#4D9EFF" fill="url(#trans)" strokeWidth={2} name="Transfers" />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Fraud Alerts */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[#FF4B6E]" /> Active Fraud Alerts
          </h3>
          <Link to="/fraud-alerts" className="text-xs text-[#7B61FF] hover:underline">View all →</Link>
        </div>
        {mockFraudAlerts.filter(f => f.status !== 'Resolved').map((alert) => (
          <div key={alert.id} className="flex items-start gap-4 p-4 rounded-xl mb-2" style={{ background: 'rgba(255,75,110,0.05)', border: '1px solid rgba(255,75,110,0.15)' }}>
            <div className="w-2 h-2 rounded-full bg-[#FF4B6E] mt-2 flex-shrink-0 animate-pulse" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-white">{alert.type}</span>
                <Badge variant={alert.severity === 'High' ? 'danger' : alert.severity === 'Medium' ? 'warning' : 'blue'}>
                  {alert.severity}
                </Badge>
              </div>
              <p className="text-xs text-[#A0A3BD]">{alert.description}</p>
              <p className="text-xs text-[#A0A3BD]/60 mt-1">{alert.propertyId} • {alert.reportedAt}</p>
            </div>
          </div>
        ))}
      </GlassCard>

      {/* Recent Properties Table */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">Recent Properties</h3>
          <Link to="/properties" className="text-xs text-[#7B61FF] hover:underline">View all →</Link>
        </div>
        <DataTable columns={propColumns} data={mockProperties} />
      </GlassCard>
    </div>
  );
}

// ──── Citizen Dashboard ────
function CitizenDashboard() {
  const { user } = useAuth();
  const myProperties = mockProperties.slice(0, 2);
  const myTxns = mockTransactions.slice(0, 3);

  const txnColumns = [
    { key: 'id', label: 'Txn ID' },
    { key: 'type', label: 'Type' },
    { key: 'amount', label: 'Amount' },
    { key: 'date', label: 'Date', sortable: true },
    { key: 'status', label: 'Status', render: (v) => txStatusBadge(v) },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <GlassCard className="p-6" style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(77,158,255,0.08))', border: '1px solid rgba(123,97,255,0.2)' }}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-xl">
            {user?.name?.charAt(0) || '👤'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Welcome back, {user?.name?.split(' ')[0]}! 👋</h2>
            <p className="text-sm text-[#A0A3BD] mt-0.5">Your blockchain wallet: <span className="text-[#7B61FF] font-mono text-xs">{user?.walletAddress}</span></p>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard icon="🏠" label="My Properties" value={myProperties.length} color="purple" />
        <StatCard icon="✅" label="Verified" value="1" change="All clear" changeType="up" color="success" />
        <StatCard icon="📋" label="Transactions" value={myTxns.length} color="blue" />
      </div>

      {/* My Properties */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">My Properties</h3>
          <Link to="/properties" className="text-xs text-[#7B61FF] hover:underline">View all →</Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {myProperties.map((prop) => (
            <GlassCard key={prop.id} hover className="p-5 group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-white group-hover:text-[#7B61FF] transition-colors">{prop.title}</h4>
                  <p className="text-xs text-[#A0A3BD] mt-0.5">{prop.address}</p>
                </div>
                {statusBadge(prop.status)}
              </div>
              <div className="flex items-center justify-between text-xs text-[#A0A3BD]">
                <span>{prop.area} • {prop.type}</span>
                <span className="font-semibold text-white">{prop.price}</span>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Link to={`/properties/${prop.id}`}>
                  <GradientButton size="sm">View Details <ArrowRight className="w-3 h-3" /></GradientButton>
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">Recent Transactions</h3>
          <Link to="/transactions" className="text-xs text-[#7B61FF] hover:underline">View all →</Link>
        </div>
        <DataTable columns={txnColumns} data={myTxns} />
      </GlassCard>

      {/* Notifications */}
      <GlassCard className="p-6">
        <h3 className="font-bold text-white mb-4">Recent Notifications</h3>
        {mockNotifications.slice(0, 3).map((n) => (
          <div key={n.id} className={`flex items-start gap-3 p-3 rounded-xl mb-2 ${!n.read ? 'bg-[#7B61FF]/5' : ''}`}>
            <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0
              ${n.type === 'success' ? 'bg-[#00D68F]' : n.type === 'danger' ? 'bg-[#FF4B6E]' : n.type === 'warning' ? 'bg-[#FFAA00]' : 'bg-[#4D9EFF]'}
            `} />
            <div>
              <p className="text-sm font-medium text-white">{n.title}</p>
              <p className="text-xs text-[#A0A3BD] mt-0.5">{n.message}</p>
              <p className="text-xs text-[#A0A3BD]/50 mt-0.5">{n.time}</p>
            </div>
          </div>
        ))}
      </GlassCard>
    </div>
  );
}

// ──── Registrar Dashboard ────
function RegistrarDashboard() {
  const pending = mockProperties.filter(p => p.status === 'Pending');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard icon="⏳" label="Pending Approvals" value={pending.length} color="warning" />
        <StatCard icon="✅" label="Approved Today" value="14" change="+4" changeType="up" color="success" />
        <StatCard icon="📋" label="Verification Queue" value="8" color="blue" />
      </div>

      {/* Pending Approvals */}
      <GlassCard className="p-6">
        <h3 className="font-bold text-white mb-4">Pending Approval Queue</h3>
        {pending.length === 0 ? (
          <EmptyState icon="🎉" title="Queue is clear!" description="All property registrations have been processed." />
        ) : (
          pending.map((prop) => (
            <div key={prop.id} className="flex items-center justify-between p-4 rounded-xl border border-[rgba(255,255,255,0.06)] mb-2 hover:border-[#FFAA00]/30 transition-all">
              <div>
                <h4 className="font-semibold text-white text-sm">{prop.title}</h4>
                <p className="text-xs text-[#A0A3BD]">{prop.id} • {prop.owner}</p>
                <p className="text-xs text-[#A0A3BD]">{prop.address}</p>
              </div>
              <div className="flex items-center gap-2">
                <GradientButton size="sm" variant="outline">Review</GradientButton>
                <GradientButton size="sm">Approve</GradientButton>
              </div>
            </div>
          ))
        )}
      </GlassCard>

      {/* Chart */}
      <GlassCard className="p-6">
        <h3 className="font-bold text-white mb-1">Weekly Processing Rate</h3>
        <p className="text-xs text-[#A0A3BD] mb-6">Properties processed per day</p>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={chartData.slice(0, 5)}>
            <defs>
              <linearGradient id="rate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFAA00" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FFAA00" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" stroke="#A0A3BD" tick={{ fontSize: 11 }} />
            <YAxis stroke="#A0A3BD" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={{ background: '#11122A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#fff' }} />
            <Area type="monotone" dataKey="registrations" stroke="#FFAA00" fill="url(#rate)" strokeWidth={2} name="Processed" />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
}

// ──── Main Dashboard ────
export default function DashboardPage() {
  const { user, isAdmin, isRegistrar } = useAuth();

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-white">
            {isAdmin ? '⚡ Admin' : isRegistrar ? '🏛️ Registrar' : '🏠 My'}{' '}
            <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-sm text-[#A0A3BD] mt-1">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {isAdmin && <AdminDashboard />}
        {isRegistrar && <RegistrarDashboard />}
        {!isAdmin && !isRegistrar && <CitizenDashboard />}
      </div>
    </div>
  );
}
