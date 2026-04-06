import React, { useState, useRef } from 'react';
import { GlassCard, GradientButton, Badge, EmptyState } from '../components/ui/index.jsx';
import { Upload, FileText, X, Eye, Hash, Trash2, Download, Plus } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const ACCEPTED = ['.pdf', '.jpg', '.png', '.doc', '.docx'];

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return '0x' + Math.abs(hash).toString(16).padStart(8, '0') + Math.random().toString(16).slice(2, 10);
}

const mockDocs = [
  { id: 1, name: 'Sale Deed.pdf', size: '2.4 MB', type: 'pdf', hash: '0xabc123def456', date: '2024-01-15', property: 'PROP-001', status: 'Verified' },
  { id: 2, name: 'NOC Certificate.pdf', size: '1.1 MB', type: 'pdf', hash: '0xdef456ghi789', date: '2024-01-10', property: 'PROP-001', status: 'Verified' },
  { id: 3, name: 'Survey Map.jpg', size: '3.8 MB', type: 'image', hash: '0xghi789jkl012', date: '2023-12-20', property: 'PROP-002', status: 'Pending' },
];

const typeIcon = (t) => t === 'pdf' ? '📄' : t === 'image' ? '🖼️' : '📁';

export default function DocumentsPage() {
  const [docs, setDocs] = useState(mockDocs);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const handleDrop = async (e) => {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer?.files || e.target.files || []);
    if (!files.length) return;
    await processFiles(files);
  };

  const processFiles = async (files) => {
    setUploading(true);
    for (const file of files) {
      await new Promise(r => setTimeout(r, 600));
      const newDoc = {
        id: Date.now() + Math.random(),
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        type: file.type.includes('image') ? 'image' : file.type.includes('pdf') ? 'pdf' : 'doc',
        hash: hashString(file.name + file.size),
        date: new Date().toISOString().split('T')[0],
        property: 'PROP-001',
        status: 'Pending',
      };
      setDocs(d => [newDoc, ...d]);
      toast.success(`${file.name} uploaded!`);
    }
    setUploading(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  const deleteDoc = (id) => {
    setDocs(d => d.filter(doc => doc.id !== id));
    toast.success('Document removed');
  };

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      <Toaster position="top-right" toastOptions={{ style: { background: '#11122A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-white mb-1">
            Document <span className="gradient-text">Management</span>
          </h1>
          <p className="text-sm text-[#A0A3BD]">Upload and manage property documents with blockchain verification.</p>
        </div>

        {/* Drop Zone */}
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 mb-6
            ${dragging
              ? 'border-[#7B61FF] bg-[#7B61FF]/10 scale-[1.01]'
              : 'border-[rgba(255,255,255,0.12)] hover:border-[#7B61FF]/50 hover:bg-[#7B61FF]/5'
            }
          `}
        >
          <input ref={inputRef} type="file" className="hidden" multiple accept={ACCEPTED.join(',')} onChange={handleDrop} />
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 transition-all ${dragging ? 'scale-110' : ''}`}
            style={{ background: 'rgba(123,97,255,0.1)', border: '1px solid rgba(123,97,255,0.3)' }}>
            {uploading ? (
              <div className="w-6 h-6 border-2 border-[#7B61FF] border-t-transparent rounded-full animate-spin" />
            ) : (
              <Upload className="w-8 h-8 text-[#7B61FF]" />
            )}
          </div>
          <h3 className="font-bold text-white mb-1">{dragging ? 'Drop files here!' : 'Drag & Drop Documents'}</h3>
          <p className="text-sm text-[#A0A3BD] mb-2">or click to browse files</p>
          <p className="text-xs text-[#A0A3BD]/60">Supports PDF, JPG, PNG, DOC (max 50MB)</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <GlassCard className="p-4 text-center">
            <p className="text-2xl font-black gradient-text">{docs.length}</p>
            <p className="text-xs text-[#A0A3BD]">Total Documents</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <p className="text-2xl font-black text-[#00D68F]">{docs.filter(d => d.status === 'Verified').length}</p>
            <p className="text-xs text-[#A0A3BD]">Verified</p>
          </GlassCard>
          <GlassCard className="p-4 text-center">
            <p className="text-2xl font-black text-[#FFAA00]">{docs.filter(d => d.status === 'Pending').length}</p>
            <p className="text-xs text-[#A0A3BD]">Pending</p>
          </GlassCard>
        </div>

        {/* Documents list */}
        {docs.length === 0 ? (
          <EmptyState icon="📁" title="No documents yet" description="Upload property documents to get started." />
        ) : (
          <div className="space-y-3">
            {docs.map(doc => (
              <GlassCard key={doc.id} hover className="p-4 group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: 'rgba(123,97,255,0.1)', border: '1px solid rgba(123,97,255,0.2)' }}>
                    {typeIcon(doc.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-semibold text-white text-sm truncate">{doc.name}</h3>
                      <Badge variant={doc.status === 'Verified' ? 'success' : 'warning'}>{doc.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#A0A3BD]">
                      <span>{doc.size}</span>
                      <span>•</span>
                      <span>{doc.property}</span>
                      <span>•</span>
                      <span>{doc.date}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Hash className="w-3 h-3 text-[#7B61FF]" />
                      <span className="text-[10px] font-mono text-[#7B61FF]">{doc.hash}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-[#A0A3BD] hover:text-white transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-[#A0A3BD] hover:text-white transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteDoc(doc.id)}
                      className="w-8 h-8 rounded-lg hover:bg-[#FF4B6E]/10 flex items-center justify-center text-[#A0A3BD] hover:text-[#FF4B6E] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
