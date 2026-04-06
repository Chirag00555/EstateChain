import React, { useState } from 'react';
import { GlassCard, GradientButton, InputField, StepIndicator, Modal, Badge } from '../components/ui/index.jsx';
import { mockProperties } from '../utils/mockData.js';
import { ArrowLeftRight, CheckCircle, Search, AlertTriangle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const STEPS = ['Select Property', 'Enter Buyer', 'Confirm Transfer'];

export default function TransferPage() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [buyer, setBuyer] = useState({ name: '', aadhaar: '', wallet: '', email: '' });
  const [errors, setErrors] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [search, setSearch] = useState('');

  const myProps = mockProperties.slice(0, 3);
  const filtered = myProps.filter(p => !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()));

  const validateBuyer = () => {
    const e = {};
    if (!buyer.name.trim()) e.name = 'Buyer name required';
    if (!buyer.aadhaar.trim()) e.aadhaar = 'Aadhaar required';
    if (!buyer.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !selected) { toast.error('Please select a property.'); return; }
    if (step === 1 && !validateBuyer()) return;
    if (step === 1) { setModalOpen(true); return; }
    setStep(s => s + 1);
  };

  const handleConfirm = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    setSubmitting(false);
    setModalOpen(false);
    setDone(true);
    toast.success('Transfer submitted to blockchain! Awaiting registrar confirmation.');
  };

  if (done) {
    return (
      <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4 flex items-center justify-center">
        <GlassCard className="p-10 text-center max-w-md w-full" glow>
          <div className="w-20 h-20 rounded-full bg-[#00D68F]/10 border-2 border-[#00D68F]/30 flex items-center justify-center mx-auto mb-6 text-4xl">
            ✅
          </div>
          <h2 className="text-xl font-black text-white mb-2">Transfer Initiated!</h2>
          <p className="text-sm text-[#A0A3BD] mb-4">
            Ownership transfer for <strong className="text-white">{selected?.title}</strong> has been submitted to the blockchain and is awaiting registrar approval.
          </p>
          <div className="space-y-2 text-xs font-mono p-4 rounded-xl bg-[#00D68F]/5 border border-[#00D68F]/20 text-[#00D68F] mb-6">
            <p>TX Hash: 0x{Math.random().toString(16).slice(2, 18)}...</p>
            <p>Status: Pending Confirmation</p>
            <p>Block: #{Math.floor(Math.random() * 9000000 + 1000000)}</p>
          </div>
          <GradientButton className="w-full" onClick={() => { setDone(false); setStep(0); setSelected(null); setBuyer({ name: '', aadhaar: '', wallet: '', email: '' }); }}>
            Start New Transfer
          </GradientButton>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      <Toaster position="top-right" toastOptions={{ style: { background: '#11122A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-black text-white mb-1">
            Property <span className="gradient-text">Transfer</span>
          </h1>
          <p className="text-sm text-[#A0A3BD]">Securely transfer property ownership on the blockchain.</p>
        </div>

        <StepIndicator steps={STEPS} currentStep={step} />

        {/* Step 0: Select Property */}
        {step === 0 && (
          <GlassCard className="p-6">
            <h2 className="font-bold text-white mb-4">Select Property to Transfer</h2>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A3BD]" />
              <input
                type="text"
                placeholder="Search your properties..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-[#05010A] border border-[rgba(255,255,255,0.08)] rounded-xl text-white placeholder-[#A0A3BD]/50 pl-10 pr-4 py-2.5 text-sm input-glow"
              />
            </div>
            <div className="space-y-3">
              {filtered.map(prop => (
                <div
                  key={prop.id}
                  onClick={() => setSelected(prop)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                    selected?.id === prop.id
                      ? 'border-[#7B61FF] bg-[#7B61FF]/10 shadow-[0_0_20px_rgba(123,97,255,0.2)]'
                      : 'border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.2)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-white text-sm">{prop.title}</h3>
                      <p className="text-xs text-[#A0A3BD] mt-0.5">{prop.address.split(',').slice(0, 2).join(',')}</p>
                      <p className="text-xs text-[#7B61FF] font-mono mt-1">{prop.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold gradient-text">{prop.price}</p>
                      <p className="text-xs text-[#A0A3BD]">{prop.area}</p>
                      {selected?.id === prop.id && (
                        <CheckCircle className="w-5 h-5 text-[#7B61FF] ml-auto mt-1" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-6">
              <GradientButton onClick={handleNext} disabled={!selected}>
                Next: Enter Buyer →
              </GradientButton>
            </div>
          </GlassCard>
        )}

        {/* Step 1: Buyer Info */}
        {step === 1 && (
          <GlassCard className="p-6">
            <h2 className="font-bold text-white mb-4">Buyer Information</h2>
            <div className="space-y-4">
              <InputField label="Buyer Full Name" id="name" placeholder="Priya Sharma" value={buyer.name} onChange={e => setBuyer(b => ({ ...b, name: e.target.value }))} error={errors.name} />
              <InputField label="Aadhaar Number" id="aadhaar" placeholder="1234-5678-9012" value={buyer.aadhaar} onChange={e => setBuyer(b => ({ ...b, aadhaar: e.target.value }))} error={errors.aadhaar} />
              <InputField label="Email Address" id="email" type="email" placeholder="buyer@email.com" value={buyer.email} onChange={e => setBuyer(b => ({ ...b, email: e.target.value }))} error={errors.email} />
              <InputField label="Blockchain Wallet (Optional)" id="wallet" placeholder="0x..." value={buyer.wallet} onChange={e => setBuyer(b => ({ ...b, wallet: e.target.value }))} />
            </div>

            {/* Warning */}
            <div className="mt-4 p-4 rounded-xl flex items-start gap-3" style={{ background: 'rgba(255,170,0,0.05)', border: '1px solid rgba(255,170,0,0.2)' }}>
              <AlertTriangle className="w-4 h-4 text-[#FFAA00] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[#FFAA00]">
                Please verify buyer details carefully. Once submitted to the blockchain, ownership transfer cannot be reversed without registrar intervention.
              </p>
            </div>

            <div className="flex justify-between mt-6">
              <GradientButton variant="outline" onClick={() => setStep(0)}>← Back</GradientButton>
              <GradientButton onClick={handleNext}>Review Summary →</GradientButton>
            </div>
          </GlassCard>
        )}

        {/* Confirm Modal */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Confirm Transfer" size="md">
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#7B61FF]/5 border border-[#7B61FF]/20">
              <p className="text-xs text-[#A0A3BD] mb-1">Property</p>
              <p className="font-semibold text-white">{selected?.title}</p>
              <p className="text-xs text-[#A0A3BD] mt-0.5">{selected?.id}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 p-3 rounded-xl bg-white/5 text-center">
                <p className="text-xs text-[#A0A3BD] mb-1">From (Current Owner)</p>
                <p className="text-sm font-semibold text-white">{selected?.owner}</p>
              </div>
              <ArrowLeftRight className="w-5 h-5 text-[#7B61FF] flex-shrink-0" />
              <div className="flex-1 p-3 rounded-xl bg-[#7B61FF]/5 text-center">
                <p className="text-xs text-[#A0A3BD] mb-1">To (New Owner)</p>
                <p className="text-sm font-semibold text-white">{buyer.name || '—'}</p>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 space-y-1 text-xs">
              <div className="flex justify-between"><span className="text-[#A0A3BD]">Property Value</span><span className="text-white font-semibold">{selected?.price}</span></div>
              <div className="flex justify-between"><span className="text-[#A0A3BD]">Stamp Duty</span><span className="text-white font-semibold">5%</span></div>
              <div className="flex justify-between"><span className="text-[#A0A3BD]">Blockchain Fee</span><span className="text-white font-semibold">₹ 500</span></div>
            </div>
            <div className="flex gap-3 mt-2">
              <GradientButton variant="outline" className="flex-1" onClick={() => setModalOpen(false)}>Cancel</GradientButton>
              <GradientButton className="flex-1" loading={submitting} onClick={handleConfirm}>
                <CheckCircle className="w-4 h-4" /> Confirm & Submit
              </GradientButton>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
