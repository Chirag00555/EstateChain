import React, { Suspense, lazy } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GlassCard, GradientButton, Badge, Loader } from '../components/ui/index.jsx';
import { mockProperties, mockOwnershipTimeline, mockTransactions } from '../utils/mockData.js';
import { QRCodeSVG } from 'qrcode.react';
import { MapPin, FileText, ArrowLeftRight, Shield, Clock, Hash, Download, Share2 } from 'lucide-react';

// Lazy load map to avoid SSR issues
const MapView = lazy(() => import('../components/MapView.jsx'));

const statusBadge = (s) => {
  const m = { Verified: 'success', Pending: 'warning', Disputed: 'danger' };
  return <Badge variant={m[s] || 'purple'}>{s}</Badge>;
};

const txStatusBadge = (s) => {
  const m = { Confirmed: 'success', Pending: 'warning', Failed: 'danger' };
  return <Badge variant={m[s] || 'purple'}>{s}</Badge>;
};

const typeIcons = { registration: '🏛️', transfer: '🔄' };

export default function PropertyDetailPage() {
  const { id } = useParams();
  const property = mockProperties.find(p => p.id === id) || mockProperties[0];
  const timeline = mockOwnershipTimeline;
  const txns = mockTransactions.filter(t => t.propertyId === id || true).slice(0, 3);

  const mockDocs = [
    { name: 'Sale Deed.pdf', size: '2.4 MB', hash: '0xabc123...', date: '2024-01-15' },
    { name: 'NOC Certificate.pdf', size: '1.1 MB', hash: '0xdef456...', date: '2024-01-10' },
    { name: 'Land Survey.pdf', size: '3.8 MB', hash: '0xghi789...', date: '2023-12-20' },
  ];

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#A0A3BD] mb-6">
          <Link to="/properties" className="hover:text-white transition-colors">Properties</Link>
          <span>/</span>
          <span className="text-white">{property.id}</span>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-black text-white mb-1">{property.title}</h1>
            <p className="text-sm text-[#A0A3BD] flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> {property.address}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {statusBadge(property.status)}
            <GradientButton size="sm" variant="outline">
              <Share2 className="w-4 h-4" /> Share
            </GradientButton>
            <Link to="/transfer">
              <GradientButton size="sm">
                <ArrowLeftRight className="w-4 h-4" /> Transfer
              </GradientButton>
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Property Info */}
            <GlassCard className="p-6">
              <h2 className="font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#7B61FF]" /> Property Details
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: 'Property ID', value: property.id, mono: true },
                  { label: 'Type', value: property.type },
                  { label: 'Area', value: property.area },
                  { label: 'Registration Date', value: property.registrationDate },
                  { label: 'Blockchain Hash', value: property.blockchainHash, mono: true },
                  { label: 'Market Value', value: property.price },
                ].map((item) => (
                  <div key={item.label} className="bg-[#7B61FF]/5 rounded-xl p-3 border border-[rgba(255,255,255,0.04)]">
                    <p className="text-xs text-[#A0A3BD] mb-1">{item.label}</p>
                    <p className={`text-sm font-semibold text-white ${item.mono ? 'font-mono text-[#7B61FF]' : ''}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Map */}
            <GlassCard className="p-6">
              <h2 className="font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#4D9EFF]" /> Location
              </h2>
              <Suspense fallback={<div className="h-48 flex items-center justify-center"><Loader size="sm" /></div>}>
                <MapView lat={property.lat} lng={property.lng} title={property.title} />
              </Suspense>
            </GlassCard>

            {/* Ownership Timeline */}
            <GlassCard className="p-6">
              <h2 className="font-bold text-white mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#6C63FF]" /> Ownership History
              </h2>
              <div className="relative pl-8 timeline-line">
                {timeline.map((item, i) => (
                  <div key={i} className={`pb-6 relative ${i === timeline.length - 1 ? '' : ''}`}>
                    {/* Node */}
                    <div className="absolute left-[-24px] w-8 h-8 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-sm animate-pulse-glow">
                      {typeIcons[item.type]}
                    </div>
                    <GlassCard className="p-4 hover-glow ml-2">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-semibold text-white text-sm">{item.event}</h4>
                        <Badge variant={item.type === 'registration' ? 'purple' : 'blue'}>{item.type}</Badge>
                      </div>
                      <p className="text-sm text-white font-medium">{item.owner}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-[#A0A3BD]">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.date}</span>
                        <span className="flex items-center gap-1 font-mono text-[#7B61FF]"><Hash className="w-3 h-3" />{item.txHash}</span>
                      </div>
                    </GlassCard>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Recent Transactions */}
            <GlassCard className="p-6">
              <h2 className="font-bold text-white mb-4 flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5 text-[#4D9EFF]" /> Transaction History
              </h2>
              <div className="space-y-2">
                {txns.map((txn) => (
                  <div key={txn.id} className="flex items-center justify-between p-3 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-white/2 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{txn.type}</span>
                        {txStatusBadge(txn.status)}
                      </div>
                      <p className="text-xs text-[#A0A3BD] mt-0.5 font-mono">{txn.txHash}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{txn.amount}</p>
                      <p className="text-xs text-[#A0A3BD]">{txn.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* QR Code */}
            <GlassCard className="p-6 text-center" glow>
              <h3 className="font-bold text-white mb-4 flex items-center justify-center gap-2">
                <Shield className="w-4 h-4 text-[#7B61FF]" /> Verify QR Code
              </h3>
              <div className="bg-white rounded-xl p-3 inline-block mb-4">
                <QRCodeSVG
                  value={`https://landchain.gov.in/verify/${property.id}`}
                  size={140}
                  bgColor="#ffffff"
                  fgColor="#05010A"
                  level="H"
                />
              </div>
              <p className="text-xs text-[#A0A3BD] mb-3">Scan to verify ownership on the blockchain</p>
              <p className="text-xs font-mono text-[#7B61FF]">{property.id}</p>
            </GlassCard>

            {/* Owner Info */}
            <GlassCard className="p-6">
              <h3 className="font-bold text-white mb-4">Owner Information</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-white font-bold">
                  {property.owner.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{property.owner}</p>
                  <p className="text-xs text-[#A0A3BD]">Aadhaar: {property.ownerAadhaar}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#A0A3BD]">Wallet</span>
                  <span className="font-mono text-[#7B61FF] text-[10px]">0x3c4d...7a8b</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#A0A3BD]">Since</span>
                  <span className="text-white">{property.registrationDate}</span>
                </div>
              </div>
            </GlassCard>

            {/* Documents */}
            <GlassCard className="p-6">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#4D9EFF]" /> Documents ({mockDocs.length})
              </h3>
              <div className="space-y-2">
                {mockDocs.map((doc) => (
                  <div key={doc.name} className="flex items-center gap-3 p-3 rounded-xl border border-[rgba(255,255,255,0.06)] hover:border-[#7B61FF]/30 transition-all group">
                    <div className="w-8 h-8 rounded-lg bg-[#FF4B6E]/10 flex items-center justify-center text-sm flex-shrink-0">
                      📄
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white truncate">{doc.name}</p>
                      <p className="text-[10px] text-[#A0A3BD] font-mono">{doc.hash}</p>
                    </div>
                    <button className="text-[#A0A3BD] hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <Link to={`/documents?propertyId=${property.id}`}>
                <GradientButton variant="outline" size="sm" className="w-full mt-3">
                  <FileText className="w-3.5 h-3.5" /> Manage Documents
                </GradientButton>
              </Link>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
