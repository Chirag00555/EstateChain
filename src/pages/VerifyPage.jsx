import React, { useState } from 'react';
import { GlassCard, GradientButton, InputField, Badge } from '../components/ui/index.jsx';
import { mockProperties } from '../utils/mockData.js';
import { Search, Shield, CheckCircle, XCircle, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function VerifyPage() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleVerify = async (e) => {
    e?.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    setNotFound(false);
    await new Promise(r => setTimeout(r, 900));
    const found = mockProperties.find(p =>
      p.id.toLowerCase() === query.trim().toLowerCase() ||
      p.title.toLowerCase().includes(query.toLowerCase())
    );
    setLoading(false);
    if (found) setResult(found);
    else setNotFound(true);
  };

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#7B61FF]/8 blur-[100px]" />
      </div>

      <div className="max-w-xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-2xl mx-auto mb-4" style={{ boxShadow: '0 0 40px rgba(123,97,255,0.4)' }}>
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-white mb-2">
            Property <span className="gradient-text">Verification</span>
          </h1>
          <p className="text-sm text-[#A0A3BD]">
            Enter a Property ID or scan a QR code to instantly verify ownership on the blockchain.
          </p>
        </div>

        {/* Search form */}
        <GlassCard className="p-6 mb-6" glow>
          <form onSubmit={handleVerify} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A3BD]" />
              <input
                type="text"
                placeholder="Enter Property ID (e.g. PROP-001)"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full bg-[#05010A] border border-[rgba(255,255,255,0.08)] rounded-xl text-white placeholder-[#A0A3BD]/50 pl-10 pr-4 py-3 text-sm input-glow"
              />
            </div>
            <GradientButton type="submit" loading={loading}>
              Verify
            </GradientButton>
          </form>

          <div className="flex items-center gap-3 mt-4">
            <div className="flex-1 h-px bg-[rgba(255,255,255,0.08)]" />
            <span className="text-xs text-[#A0A3BD]">or try a demo</span>
            <div className="flex-1 h-px bg-[rgba(255,255,255,0.08)]" />
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {mockProperties.map(p => (
              <button
                key={p.id}
                onClick={() => { setQuery(p.id); }}
                className="px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.08)] text-xs text-[#A0A3BD] hover:text-white hover:border-[#7B61FF]/40 transition-all"
              >
                {p.id}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Loading */}
        {loading && (
          <GlassCard className="p-8 text-center">
            <div className="w-12 h-12 border-2 border-[rgba(123,97,255,0.2)] border-t-[#7B61FF] rounded-full animate-spin mx-auto mb-4 glow-purple" />
            <p className="text-[#A0A3BD] text-sm">Querying blockchain...</p>
          </GlassCard>
        )}

        {/* Not found */}
        {notFound && (
          <GlassCard className="p-8 text-center" style={{ border: '1px solid rgba(255,75,110,0.2)', boxShadow: '0 0 30px rgba(255,75,110,0.1)' }}>
            <div className="w-16 h-16 rounded-2xl bg-[#FF4B6E]/10 flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-8 h-8 text-[#FF4B6E]" />
            </div>
            <h3 className="font-bold text-white mb-2">Property Not Found</h3>
            <p className="text-sm text-[#A0A3BD]">
              No registered property found for "<strong className="text-white">{query}</strong>". 
              This property may not be registered on LandChain.
            </p>
            <Badge variant="danger" className="mt-4">⚠ Unverified</Badge>
          </GlassCard>
        )}

        {/* Result */}
        {result && (
          <GlassCard className="p-6 animate-slide-up" style={{ border: '1px solid rgba(0,214,143,0.2)', boxShadow: '0 0 30px rgba(0,214,143,0.1)' }}>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[rgba(255,255,255,0.08)]">
              <div className="w-12 h-12 rounded-xl bg-[#00D68F]/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-[#00D68F]" />
              </div>
              <div>
                <h2 className="font-bold text-white">{result.title}</h2>
                <p className="text-xs text-[#00D68F] font-semibold">✓ Verified on Blockchain</p>
              </div>
              <Badge variant="success" className="ml-auto">{result.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { label: 'Property ID', value: result.id, mono: true },
                { label: 'Owner', value: result.owner },
                { label: 'Type', value: result.type },
                { label: 'Area', value: result.area },
                { label: 'Registration Date', value: result.registrationDate },
                { label: 'Blockchain Hash', value: result.blockchainHash, mono: true },
              ].map(item => (
                <div key={item.label} className="p-3 rounded-xl bg-[#00D68F]/5 border border-[#00D68F]/10">
                  <p className="text-xs text-[#A0A3BD] mb-0.5">{item.label}</p>
                  <p className={`text-sm font-semibold text-white ${item.mono ? 'font-mono text-[#7B61FF] text-xs' : ''}`}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Last transaction */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 mb-4">
              <div className="w-2 h-2 rounded-full bg-[#00D68F]" />
              <div className="text-xs text-[#A0A3BD]">
                Last transaction on <strong className="text-white">{result.registrationDate}</strong> —{' '}
                Registered to <strong className="text-white">{result.owner}</strong>
              </div>
            </div>

            {/* QR */}
            <div className="text-center">
              <p className="text-xs text-[#A0A3BD] mb-3">QR Code for this property</p>
              <div className="bg-white rounded-xl p-2 inline-block">
                <QRCodeSVG value={`https://landchain.gov.in/verify/${result.id}`} size={100} bgColor="#fff" fgColor="#05010A" />
              </div>
            </div>
          </GlassCard>
        )}

        {/* Info */}
        {!result && !loading && !notFound && (
          <div className="text-center text-xs text-[#A0A3BD]/60 mt-8">
            <Shield className="w-8 h-8 mx-auto mb-2 text-[#A0A3BD]/30" />
            This public verification portal queries the LandChain blockchain network.
            No login required.
          </div>
        )}
      </div>
    </div>
  );
}
