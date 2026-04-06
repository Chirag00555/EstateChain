import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GlassCard, GradientButton, InputField, SelectField } from '../components/ui/index.jsx';
import { Eye, EyeOff, Lock, Mail, User, Hash, Shield, ChevronRight } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const roleOptions = [
  { value: 'citizen', label: '👤 Citizen' },
  { value: 'registrar', label: '🏛️ Registrar Officer' },
  { value: 'admin', label: '⚡ Government Admin' },
];

export default function AuthPage() {
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', aadhaar: '', role: 'citizen' });
  const [errors, setErrors] = useState({});

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const validate = () => {
    const e = {};
    if (mode === 'register' && !form.name.trim()) e.name = 'Name required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (mode === 'register' && form.aadhaar && !form.aadhaar.match(/^\d{4}-?\d{4}-?\d{4}$/)) {
      e.aadhaar = 'Enter valid 12-digit Aadhaar';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        toast.success('Welcome back! Redirecting...');
        setTimeout(() => navigate('/dashboard'), 600);
      } else {
        await register(form);
        toast.success('Account created! Welcome to LandChain.');
        setTimeout(() => navigate('/dashboard'), 600);
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    setErrors(er => ({ ...er, [field]: undefined }));
  };

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid flex items-center justify-center px-4 py-24">
      <Toaster position="top-right" toastOptions={{
        style: { background: '#11122A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
      }} />

      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[30%] w-96 h-96 rounded-full bg-[#7B61FF]/10 blur-[100px]" />
        <div className="absolute bottom-[20%] right-[30%] w-64 h-64 rounded-full bg-[#4D9EFF]/8 blur-[80px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-2xl mx-auto mb-4" style={{ boxShadow: '0 0 40px rgba(123,97,255,0.4)' }}>
            ⛓
          </div>
          <h1 className="text-2xl font-black text-white">
            {mode === 'login' ? 'Welcome Back' : 'Join LandChain'}
          </h1>
          <p className="text-sm text-[#A0A3BD] mt-2">
            {mode === 'login'
              ? 'Sign in to access your property records'
              : 'Create your blockchain property account'}
          </p>
        </div>

        <GlassCard className="p-8" glow>
          {/* Mode toggle tabs */}
          <div className="flex rounded-xl overflow-hidden border border-[rgba(255,255,255,0.08)] mb-6">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setErrors({}); }}
                className={`flex-1 py-2.5 text-sm font-semibold transition-all duration-200
                  ${mode === m
                    ? 'bg-gradient-to-r from-[#6C63FF] to-[#4D9EFF] text-white'
                    : 'text-[#A0A3BD] hover:text-white hover:bg-white/5'
                  }
                `}
              >
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <InputField
                label="Full Name"
                id="name"
                placeholder="Rajesh Kumar Sharma"
                value={form.name}
                onChange={set('name')}
                error={errors.name}
                prefix={<User className="w-4 h-4" />}
              />
            )}

            <InputField
              label="Email Address"
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={set('email')}
              error={errors.email}
              prefix={<Mail className="w-4 h-4" />}
            />

            <div className="relative">
              <InputField
                label="Password"
                id="password"
                type={showPwd ? 'text' : 'password'}
                placeholder="Min 6 characters"
                value={form.password}
                onChange={set('password')}
                error={errors.password}
                prefix={<Lock className="w-4 h-4" />}
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-9 text-[#A0A3BD] hover:text-white transition-colors"
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {mode === 'register' && (
              <>
                <InputField
                  label="Aadhaar Number (Optional)"
                  id="aadhaar"
                  placeholder="1234-5678-9012"
                  value={form.aadhaar}
                  onChange={set('aadhaar')}
                  error={errors.aadhaar}
                  prefix={<Hash className="w-4 h-4" />}
                />
                <SelectField
                  label="Account Role"
                  id="role"
                  value={form.role}
                  onChange={set('role')}
                  options={roleOptions}
                />
              </>
            )}

            {mode === 'login' && (
              <div className="flex justify-end">
                <button type="button" className="text-xs text-[#7B61FF] hover:underline">Forgot password?</button>
              </div>
            )}

            <GradientButton type="submit" loading={loading} className="w-full mt-2" size="md">
              {mode === 'login' ? 'Sign In' : 'Create Account'}
              <ChevronRight className="w-4 h-4" />
            </GradientButton>
          </form>

          {/* Demo credentials */}
          {mode === 'login' && (
            <div className="mt-6 p-4 rounded-xl bg-[#7B61FF]/5 border border-[#7B61FF]/20">
              <p className="text-xs font-semibold text-[#7B61FF] mb-2 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Demo Credentials
              </p>
              <div className="space-y-1.5">
                {[
                  { email: 'admin@gov.in', role: 'Admin' },
                  { email: 'registrar@gov.in', role: 'Registrar' },
                  { email: 'citizen@email.com', role: 'Citizen' },
                ].map((c) => (
                  <button
                    key={c.email}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, email: c.email, password: 'demo123' }))}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#7B61FF]/10 transition-colors text-xs"
                  >
                    <span className="text-white font-medium">{c.role}</span>
                    <span className="text-[#A0A3BD] ml-2">{c.email}</span>
                  </button>
                ))}
                <p className="text-[#A0A3BD]/60 text-xs mt-1">Password: any 6+ characters</p>
              </div>
            </div>
          )}
        </GlassCard>

        <p className="text-center text-xs text-[#A0A3BD] mt-6">
          By continuing, you agree to our{' '}
          <a href="#" className="text-[#7B61FF] hover:underline">Terms of Service</a>{' '}
          and{' '}
          <a href="#" className="text-[#7B61FF] hover:underline">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}
