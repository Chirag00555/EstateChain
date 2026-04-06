import React, { useState } from 'react';
import { GlassCard, GradientButton, InputField, StepIndicator, Badge } from '../components/ui/index.jsx';
import { MapPin, Upload, CheckCircle } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { Suspense, lazy } from 'react';
const MapView = lazy(() => import('../components/MapView.jsx'));

const STEPS = ['Basic Info', 'Location', 'Documents', 'Review'];

const propertyTypes = ['Residential', 'Commercial', 'Agricultural', 'Industrial'];
const states = ['Andhra Pradesh', 'Delhi', 'Goa', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra', 'Rajasthan', 'Tamil Nadu', 'Uttar Pradesh', 'West Bengal'];

export default function AddPropertyPage() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    title: '', type: 'Residential', area: '', pin: '', price: '',
    address: '', city: '', state: 'Karnataka', lat: 12.9716, lng: 77.5946,
    surveyNo: '', khasraNo: '', description: '',
  });
  const [errors, setErrors] = useState({});
  const [files, setFiles] = useState([]);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title required';
    if (!form.area.trim()) e.area = 'Area required';
    if (!form.address.trim()) e.address = 'Address required';
    if (!form.city.trim()) e.city = 'City required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !validate()) return;
    setStep(s => s + 1);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 2000));
    setSubmitting(false);
    setDone(true);
    toast.success('Property submitted to blockchain!');
  };

  if (done) {
    const newId = 'PROP-' + Math.floor(Math.random() * 900 + 100);
    return (
      <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4 flex items-center justify-center">
        <GlassCard className="p-10 text-center max-w-md w-full" glow>
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-xl font-black text-white mb-2">Property Submitted!</h2>
          <p className="text-sm text-[#A0A3BD] mb-4">
            <strong className="text-white">{form.title}</strong> has been submitted. Your application is pending registrar approval.
          </p>
          <div className="p-4 rounded-xl bg-[#7B61FF]/5 border border-[#7B61FF]/20 mb-6 font-mono text-sm text-[#7B61FF]">
            Property ID: {newId}
          </div>
          <GradientButton className="w-full" onClick={() => { setDone(false); setStep(0); setForm({ title: '', type: 'Residential', area: '', pin: '', price: '', address: '', city: '', state: 'Karnataka', lat: 12.9716, lng: 77.5946, surveyNo: '', khasraNo: '', description: '' }); setFiles([]); }}>
            Add Another Property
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
            Register <span className="gradient-text">New Property</span>
          </h1>
          <p className="text-sm text-[#A0A3BD]">Add your property to the blockchain registry in 4 simple steps.</p>
        </div>

        <StepIndicator steps={STEPS} currentStep={step} />

        {/* Step 0: Basic Info */}
        {step === 0 && (
          <GlassCard className="p-6 space-y-4">
            <h2 className="font-bold text-white">Property Information</h2>
            <InputField label="Property Title *" id="title" placeholder="e.g. Krishna Niwas" value={form.title} onChange={set('title')} error={errors.title} />
            <div>
              <label className="text-sm font-medium text-[#A0A3BD] block mb-1.5">Property Type *</label>
              <div className="grid grid-cols-2 gap-2">
                {propertyTypes.map(t => (
                  <button
                    key={t} type="button"
                    onClick={() => setForm(f => ({ ...f, type: t }))}
                    className={`py-2.5 px-4 rounded-xl text-sm font-medium transiton-all border ${form.type === t ? 'border-[#7B61FF] bg-[#7B61FF]/10 text-[#7B61FF]' : 'border-[rgba(255,255,255,0.08)] text-[#A0A3BD] hover:text-white'}`}
                  >{t}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Area (sq.ft / acres)" id="area" placeholder="e.g. 2400 sq.ft" value={form.area} onChange={set('area')} error={errors.area} />
              <InputField label="Market Value (₹)" id="price" placeholder="e.g. 1,20,00,000" value={form.price} onChange={set('price')} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InputField label="Survey Number" id="surveyNo" placeholder="e.g. 123/4A" value={form.surveyNo} onChange={set('surveyNo')} />
              <InputField label="Khasra / Plot No." id="khasraNo" placeholder="e.g. K-234" value={form.khasraNo} onChange={set('khasraNo')} />
            </div>
            <InputField label="Description" id="description" placeholder="Brief property description..." value={form.description} onChange={set('description')} />
          </GlassCard>
        )}

        {/* Step 1: Location */}
        {step === 1 && (
          <GlassCard className="p-6 space-y-4">
            <h2 className="font-bold text-white flex items-center gap-2"><MapPin className="w-5 h-5 text-[#7B61FF]" /> Location Details</h2>
            <InputField label="Address Line *" id="address" placeholder="Street, Locality" value={form.address} onChange={set('address')} error={errors.address} />
            <div className="grid grid-cols-2 gap-4">
              <InputField label="City *" id="city" placeholder="Bangalore" value={form.city} onChange={set('city')} error={errors.city} />
              <InputField label="PIN Code" id="pin" placeholder="560001" value={form.pin} onChange={set('pin')} />
            </div>
            <div>
              <label className="text-sm font-medium text-[#A0A3BD] block mb-1.5">State</label>
              <select
                value={form.state}
                onChange={set('state')}
                className="w-full bg-[#05010A] border border-[rgba(255,255,255,0.08)] rounded-xl text-white px-4 py-3 text-sm input-glow"
                style={{ colorScheme: 'dark' }}
              >
                {states.map(s => <option key={s} value={s} className="bg-[#11122A]">{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#A0A3BD] block mb-1.5">Map Location (Click to set pin)</label>
              <Suspense fallback={<div className="h-48 bg-[#0B0B1F] rounded-xl flex items-center justify-center text-[#A0A3BD] text-sm">Loading map...</div>}>
                <MapView lat={form.lat} lng={form.lng} title={form.title || 'New Property'} />
              </Suspense>
              <p className="text-xs text-[#A0A3BD] mt-2">Coordinates: {form.lat.toFixed(4)}, {form.lng.toFixed(4)}</p>
            </div>
          </GlassCard>
        )}

        {/* Step 2: Documents */}
        {step === 2 && (
          <GlassCard className="p-6">
            <h2 className="font-bold text-white mb-4 flex items-center gap-2"><Upload className="w-5 h-5 text-[#4D9EFF]" /> Upload Documents</h2>
            <div
              className="border-2 border-dashed border-[rgba(255,255,255,0.12)] rounded-2xl p-8 text-center cursor-pointer hover:border-[#7B61FF]/50 transition-all"
              onClick={() => document.getElementById('doc-upload').click()}
            >
              <input
                id="doc-upload" type="file" className="hidden" multiple
                onChange={(e) => setFiles(f => [...f, ...Array.from(e.target.files)])}
              />
              <div className="text-3xl mb-2">📄</div>
              <p className="text-sm font-medium text-white mb-1">Drop documents here</p>
              <p className="text-xs text-[#A0A3BD]">Sale deed, NOC, Survey report, Mutation records, etc.</p>
            </div>
            {files.length > 0 && (
              <div className="mt-4 space-y-2">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-[rgba(255,255,255,0.06)]">
                    <span className="text-lg">📄</span>
                    <span className="text-sm text-white flex-1 truncate">{f.name}</span>
                    <span className="text-xs text-[#A0A3BD]">{(f.size / 1024).toFixed(0)} KB</span>
                    <button onClick={() => setFiles(fs => fs.filter((_, j) => j !== i))} className="text-[#FF4B6E] hover:text-red-400 text-xs">✕</button>
                  </div>
                ))}
              </div>
            )}
            {files.length === 0 && (
              <p className="text-center text-xs text-[#A0A3BD] mt-4">You can skip this and add documents later.</p>
            )}
          </GlassCard>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <GlassCard className="p-6">
            <h2 className="font-bold text-white mb-4">Review & Submit</h2>
            <div className="space-y-3">
              {[
                { label: 'Title', value: form.title },
                { label: 'Type', value: form.type },
                { label: 'Area', value: form.area },
                { label: 'Market Value', value: form.price ? `₹ ${form.price}` : '—' },
                { label: 'Address', value: `${form.address}, ${form.city}, ${form.state} ${form.pin}` },
                { label: 'Survey No.', value: form.surveyNo || '—' },
                { label: 'Documents', value: `${files.length} uploaded` },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center py-2 border-b border-[rgba(255,255,255,0.06)]">
                  <span className="text-sm text-[#A0A3BD]">{item.label}</span>
                  <span className="text-sm font-medium text-white">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 rounded-xl bg-[#7B61FF]/5 border border-[#7B61FF]/20 text-xs text-[#A0A3BD]">
              By submitting, you confirm that all provided information is accurate and you are the legal owner of this property. This will be recorded on the blockchain and reviewed by a registered authority.
            </div>
          </GlassCard>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          {step > 0 ? (
            <GradientButton variant="outline" onClick={() => setStep(s => s - 1)}>← Back</GradientButton>
          ) : <div />}
          {step < STEPS.length - 1 ? (
            <GradientButton onClick={handleNext}>Next →</GradientButton>
          ) : (
            <GradientButton loading={submitting} onClick={handleSubmit}>
              <CheckCircle className="w-4 h-4" /> Submit to Blockchain
            </GradientButton>
          )}
        </div>
      </div>
    </div>
  );
}
