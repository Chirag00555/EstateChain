import React, { useState } from 'react';
import { GlassCard, GradientButton, InputField, Badge } from '../components/ui/index.jsx';
import { useAuth } from '../context/AuthContext';
import { QRCodeSVG } from 'qrcode.react';
import { User, Mail, Hash, Wallet, Shield, Edit3, Save, X, Copy, CheckCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const roleBadgeVariant = { admin: 'danger', registrar: 'warning', citizen: 'blue' };
const roleLabel = { admin: '⚡ Government Admin', registrar: '🏛️ Registrar Officer', citizen: '👤 Citizen' };

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '+91 98765 43210' });

  const copyWallet = () => {
    navigator.clipboard.writeText(user?.walletAddress || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Wallet address copied!');
  };

  const handleSave = async () => {
    await new Promise(r => setTimeout(r, 500));
    setEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      <Toaster position="top-right" toastOptions={{ style: { background: '#11122A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-black text-white mb-6">
          My <span className="gradient-text">Profile</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-2 space-y-5">
            <GlassCard className="p-6" glow>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-2xl font-black text-white"
                    style={{ boxShadow: '0 0 30px rgba(123,97,255,0.4)' }}>
                    {user?.name?.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">{user?.name}</h2>
                    <Badge variant={roleBadgeVariant[user?.role] || 'purple'}>{roleLabel[user?.role]}</Badge>
                  </div>
                </div>
                {!editing ? (
                  <GradientButton size="sm" variant="outline" onClick={() => setEditing(true)}>
                    <Edit3 className="w-4 h-4" /> Edit
                  </GradientButton>
                ) : (
                  <div className="flex gap-2">
                    <GradientButton size="sm" onClick={handleSave}><Save className="w-4 h-4" /> Save</GradientButton>
                    <GradientButton size="sm" variant="ghost" onClick={() => setEditing(false)}><X className="w-4 h-4" /></GradientButton>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {editing ? (
                  <>
                    <InputField label="Full Name" id="name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} prefix={<User className="w-4 h-4" />} />
                    <InputField label="Email Address" id="email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} prefix={<Mail className="w-4 h-4" />} />
                    <InputField label="Phone Number" id="phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                  </>
                ) : (
                  <div className="space-y-3">
                    {[
                      { icon: <User className="w-4 h-4" />, label: 'Full Name', value: user?.name },
                      { icon: <Mail className="w-4 h-4" />, label: 'Email', value: user?.email },
                      { icon: <Hash className="w-4 h-4" />, label: 'Aadhaar', value: user?.aadhaar },
                      { icon: <Shield className="w-4 h-4" />, label: 'Role', value: roleLabel[user?.role] },
                    ].map(item => (
                      <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                        <span className="text-[#7B61FF]">{item.icon}</span>
                        <div>
                          <p className="text-xs text-[#A0A3BD]">{item.label}</p>
                          <p className="text-sm font-medium text-white">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </GlassCard>

            {/* Blockchain Wallet */}
            <GlassCard className="p-6">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-[#4D9EFF]" /> Blockchain Wallet
              </h3>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#4D9EFF]/5 border border-[#4D9EFF]/20">
                <div className="flex-1">
                  <p className="text-xs text-[#A0A3BD] mb-1">Wallet Address</p>
                  <p className="font-mono text-sm text-white break-all">{user?.walletAddress}</p>
                </div>
                <button
                  onClick={copyWallet}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[#A0A3BD] hover:text-white hover:bg-white/10 transition-all flex-shrink-0"
                >
                  {copied ? <CheckCircle className="w-4 h-4 text-[#00D68F]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-[#A0A3BD] mt-2">This is your unique blockchain identity. Keep it safe.</p>
            </GlassCard>

            {/* Danger Zone */}
            <GlassCard className="p-6" style={{ border: '1px solid rgba(255,75,110,0.2)' }}>
              <h3 className="font-bold text-white mb-2">Account</h3>
              <p className="text-sm text-[#A0A3BD] mb-4">Sign out from all devices.</p>
              <GradientButton variant="danger" onClick={handleLogout}>Sign Out</GradientButton>
            </GlassCard>
          </div>

          {/* Sidebar - QR + Stats */}
          <div className="space-y-5">
            <GlassCard className="p-6 text-center" glow>
              <h3 className="font-bold text-white mb-4">Your Digital ID</h3>
              <div className="bg-white rounded-xl p-3 inline-block mb-3">
                <QRCodeSVG value={`LandChain:${user?.walletAddress}:${user?.email}`} size={110} bgColor="#fff" fgColor="#05010A" level="H" />
              </div>
              <p className="text-xs text-[#A0A3BD]">Scan to share your blockchain identity</p>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="font-bold text-white mb-4">Activity</h3>
              <div className="space-y-3">
                {[
                  { label: 'Properties', value: '2', color: '#7B61FF' },
                  { label: 'Transactions', value: '4', color: '#4D9EFF' },
                  { label: 'Documents', value: '7', color: '#00D68F' },
                  { label: 'Alerts', value: '0', color: '#FFAA00' },
                ].map(s => (
                  <div key={s.label} className="flex items-center justify-between py-2 border-b border-[rgba(255,255,255,0.06)]">
                    <span className="text-sm text-[#A0A3BD]">{s.label}</span>
                    <span className="text-sm font-bold" style={{ color: s.color }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
