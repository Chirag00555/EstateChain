import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GlassCard, GradientButton } from '../components/ui/index.jsx';
import { Shield, Zap, Lock, Globe, CheckCircle, ArrowRight, ChevronRight } from 'lucide-react';
import Footer from '../components/layout/Footer.jsx';

// ──── Floating Blockchain Node Animation ────
function BlockchainCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let nodes = [];
    const W = canvas.width = canvas.offsetWidth;
    const H = canvas.height = canvas.offsetHeight;

    // Create nodes
    for (let i = 0; i < 16; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 4 + 2,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.6 + 0.2,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Draw connections
      nodes.forEach((a, i) => {
        nodes.forEach((b, j) => {
          if (j <= i) return;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 180) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            const alpha = (1 - dist / 180) * 0.25;
            ctx.strokeStyle = `rgba(123,97,255,${alpha})`;
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 4]);
            ctx.lineDashOffset = -Date.now() / 60;
            ctx.stroke();
            ctx.setLineDash([]);
          }
        });
      });

      // Draw nodes
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 3);
        grad.addColorStop(0, `rgba(123,97,255,${n.alpha})`);
        grad.addColorStop(1, 'rgba(123,97,255,0)');
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(123,97,255,${n.alpha + 0.3})`;
        ctx.fill();
      });

      // Move nodes
      nodes.forEach((n) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ width: '100%', height: '100%' }}
    />
  );
}

// ──── Features ────
const features = [
  { icon: '🔗', title: 'Immutable Records', desc: 'Every transaction is permanently recorded on the blockchain, making records tamper-proof and transparent.', color: 'purple' },
  { icon: '🛡️', title: 'Fraud Prevention', desc: 'AI-powered fraud detection with real-time alerts to prevent duplicate registrations and document forgery.', color: 'blue' },
  { icon: '⚡', title: 'Instant Verification', desc: 'Verify property ownership in seconds using our QR-based decentralized verification portal.', color: 'success' },
  { icon: '🌍', title: 'Pan-India Network', desc: 'Connected across all 28 states and 8 UTs with 500+ district sub-registrar offices.', color: 'warning' },
  { icon: '📜', title: 'Digital Documents', desc: 'Upload, verify, and store all property documents securely with cryptographic hash verification.', color: 'purple' },
  { icon: '🏛️', title: 'Government Integrated', desc: 'Seamlessly integrated with Aadhaar, ULPIN, and DILRMP for complete digital-physical record sync.', color: 'blue' },
];

const colors = {
  purple: { bg: 'rgba(123,97,255,0.1)', border: 'rgba(123,97,255,0.2)', text: '#7B61FF' },
  blue: { bg: 'rgba(77,158,255,0.1)', border: 'rgba(77,158,255,0.2)', text: '#4D9EFF' },
  success: { bg: 'rgba(0,214,143,0.1)', border: 'rgba(0,214,143,0.2)', text: '#00D68F' },
  warning: { bg: 'rgba(255,170,0,0.1)', border: 'rgba(255,170,0,0.2)', text: '#FFAA00' },
};

// ──── Steps ────
const steps = [
  { step: '01', title: 'Register & Verify', desc: 'Create your account with Aadhaar verification. Your identity is secured and linked to your digital wallet.', icon: '👤' },
  { step: '02', title: 'Submit Property', desc: 'Upload land documents, survey records and geo-coordinates. Our system validates authenticity via ULPIN.', icon: '📋' },
  { step: '03', title: 'Registrar Review', desc: 'Government-appointed registrars review and digitally sign your property record on the blockchain.', icon: '✅' },
  { step: '04', title: 'Blockchain Confirmation', desc: 'Your property gets a unique hash and QR code. The record is permanently added to the public ledger.', icon: '⛓️' },
];

const stats = [
  { value: '12.8L+', label: 'Properties Registered' },
  { value: '₹4.2T', label: 'Total Property Value' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '500+', label: 'Sub-registrar Offices' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#05010A] bg-grid">
      {/* Radial glow bg */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] rounded-full bg-[#7B61FF]/10 blur-[120px]" />
        <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#4D9EFF]/8 blur-[100px]" />
        <div className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] rounded-full bg-[#6C63FF]/6 blur-[80px]" />
      </div>

      {/* ──── HERO ──── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <BlockchainCanvas />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#7B61FF]/30 bg-[#7B61FF]/10 text-[#7B61FF] text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-[#7B61FF] animate-pulse" />
            Powered by Blockchain Technology • Government of India
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-black leading-none mb-6">
            <span className="gradient-text">Land Registry</span>
            <br />
            <span className="text-white">Reimagined for</span>
            <br />
            <span className="text-white">Digital India 🇮🇳</span>
          </h1>

          <p className="text-lg md:text-xl text-[#A0A3BD] max-w-2xl mx-auto mb-10 leading-relaxed">
            Transparent. Tamper-proof. Trusted. The first blockchain-based land registry 
            system connecting 1.4 billion citizens with secure, instant property verification.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Link to="/auth">
              <GradientButton size="lg">
                Get Started Free <ArrowRight className="w-5 h-5" />
              </GradientButton>
            </Link>
            <Link to="/verify">
              <GradientButton variant="outline" size="lg">
                <Shield className="w-5 h-5" /> Verify Property
              </GradientButton>
            </Link>
          </div>

          {/* Stats Ribbon */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s) => (
              <GlassCard key={s.label} className="p-4 text-center">
                <p className="text-2xl md:text-3xl font-black gradient-text mb-1">{s.value}</p>
                <p className="text-xs text-[#A0A3BD]">{s.label}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ──── FEATURES ──── */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4D9EFF]/30 bg-[#4D9EFF]/10 text-[#4D9EFF] text-xs font-semibold uppercase tracking-wider mb-4">
              Platform Features
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Built for <span className="gradient-text">Trust & Scale</span>
            </h2>
            <p className="text-[#A0A3BD] max-w-xl mx-auto">
              LandChain combines blockchain immutability with government-grade security to deliver the most reliable land registry platform in India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => {
              const c = colors[f.color];
              return (
                <GlassCard key={f.title} hover className="p-6 group">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{ background: c.bg, border: `1px solid ${c.border}` }}
                  >
                    {f.icon}
                  </div>
                  <h3 className="font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-[#A0A3BD] leading-relaxed">{f.desc}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──── HOW IT WORKS ──── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#7B61FF]/30 bg-[#7B61FF]/10 text-[#7B61FF] text-xs font-semibold uppercase tracking-wider mb-4">
              Process
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              How <span className="gradient-text">LandChain</span> Works
            </h2>
            <p className="text-[#A0A3BD] max-w-xl mx-auto">
              Four simple steps to secure your property on the blockchain forever.
            </p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#6C63FF] via-[#4D9EFF] to-transparent hidden md:block" />

            <div className="space-y-8">
              {steps.map((s, i) => (
                <div key={s.step} className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#4D9EFF] flex items-center justify-center text-2xl z-10 group-hover:scale-105 transition-transform duration-300" style={{ boxShadow: '0 0 30px rgba(123,97,255,0.3)' }}>
                    {s.icon}
                  </div>
                  <GlassCard hover className="flex-1 p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-[#7B61FF] tracking-widest">{s.step}</span>
                      <h3 className="font-bold text-white">{s.title}</h3>
                    </div>
                    <p className="text-sm text-[#A0A3BD] leading-relaxed">{s.desc}</p>
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──── BENEFITS ──── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Why Choose <span className="gradient-text">LandChain?</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: '🔒', title: 'Zero Fraud Guarantees', desc: 'Blockchain records cannot be altered. Every transaction has a cryptographic proof.' },
              { icon: '⚡', title: 'Instant Verification', desc: 'Verify any property in seconds. No queues, no paperwork, no middlemen.' },
              { icon: '💸', title: 'Lower Transaction Costs', desc: 'Digital records reduce stamp duty fraud and eliminate broker fees.' },
              { icon: '📱', title: 'Mobile-First Access', desc: 'Access your property records anywhere, anytime from any device.' },
              { icon: '🏛️', title: 'Legal Compliance', desc: 'Fully compliant with Registration Act 1908 and IT Act 2000.' },
              { icon: '🌐', title: 'Pan-India Visibility', desc: 'Single national database with state-level customization support.' },
            ].map((b) => (
              <div key={b.title} className="flex items-start gap-4 p-5 rounded-xl hover:bg-white/5 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-[#7B61FF]/10 border border-[#7B61FF]/20 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {b.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{b.title}</h3>
                  <p className="text-sm text-[#A0A3BD]">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── CTA BANNER ──── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(77,158,255,0.15))',
              border: '1px solid rgba(123,97,255,0.3)',
              boxShadow: '0 0 60px rgba(123,97,255,0.2)',
            }}
          >
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="relative z-10">
              <div className="text-5xl mb-6">⛓️</div>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                Ready to Secure Your Property?
              </h2>
              <p className="text-[#A0A3BD] mb-8 max-w-lg mx-auto">
                Join 89,000+ citizens who have already secured their land records on the blockchain. Free for all Indian citizens.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/auth">
                  <GradientButton size="lg">
                    Register Now — It's Free <ArrowRight className="w-5 h-5" />
                  </GradientButton>
                </Link>
                <Link to="/verify">
                  <GradientButton variant="outline" size="lg">
                    Verify Property <ChevronRight className="w-5 h-5" />
                  </GradientButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
