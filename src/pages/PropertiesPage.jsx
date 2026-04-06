import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GlassCard, GradientButton, InputField, DataTable, Badge, EmptyState, SectionHeader } from '../components/ui/index.jsx';
import { mockProperties } from '../utils/mockData.js';
import { Search, Filter, Plus, Building2, MapPin, ChevronRight } from 'lucide-react';
import { useDebounce } from '../hooks/index.js';

const statusBadge = (s) => {
  const m = { Verified: 'success', Pending: 'warning', Disputed: 'danger', Registered: 'blue' };
  return <Badge variant={m[s] || 'purple'}>{s}</Badge>;
};

const typeBadge = (t) => {
  const m = { Residential: 'purple', Commercial: 'blue', Agricultural: 'success', Industrial: 'warning' };
  return <Badge variant={m[t] || 'purple'}>{t}</Badge>;
};

const types = ['All', 'Residential', 'Commercial', 'Agricultural', 'Industrial'];
const statuses = ['All', 'Verified', 'Pending', 'Disputed'];

export default function PropertiesPage() {
  const navigate = useNavigate();
  const [view, setView] = useState('grid'); // 'grid' | 'table'
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [page, setPage] = useState(1);
  const PER_PAGE = 6;

  const debouncedSearch = useDebounce(search, 300);

  const filtered = useMemo(() => {
    return mockProperties.filter((p) => {
      const s = debouncedSearch.toLowerCase();
      const matchSearch = !s || p.title.toLowerCase().includes(s) || p.id.toLowerCase().includes(s) || p.owner.toLowerCase().includes(s) || p.address.toLowerCase().includes(s);
      const matchType = filterType === 'All' || p.type === filterType;
      const matchStatus = filterStatus === 'All' || p.status === filterStatus;
      return matchSearch && matchType && matchStatus;
    });
  }, [debouncedSearch, filterType, filterStatus]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const tableColumns = [
    { key: 'id', label: 'Property ID', sortable: true },
    { key: 'title', label: 'Title', sortable: true },
    { key: 'type', label: 'Type', render: (v) => typeBadge(v) },
    { key: 'owner', label: 'Owner', sortable: true },
    { key: 'area', label: 'Area' },
    { key: 'price', label: 'Value' },
    { key: 'status', label: 'Status', render: (v) => statusBadge(v) },
    { key: 'id', label: '', render: (v) => (
      <Link to={`/properties/${v}`} className="text-[#7B61FF] hover:underline text-xs font-medium">View →</Link>
    )},
  ];

  return (
    <div className="min-h-screen bg-[#05010A] bg-grid pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Property Registry"
          subtitle={`${filtered.length} properties found`}
          action={
            <div className="flex items-center gap-2">
              <Link to="/properties/add">
                <GradientButton size="sm">
                  <Plus className="w-4 h-4" /> Add Property
                </GradientButton>
              </Link>
            </div>
          }
        />

        {/* Filters */}
        <GlassCard className="p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A3BD]" />
              <input
                type="text"
                placeholder="Search by ID, title, owner, address..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full bg-[#05010A] border border-[rgba(255,255,255,0.08)] rounded-xl text-white placeholder-[#A0A3BD]/50 pl-10 pr-4 py-2.5 text-sm input-glow"
              />
            </div>

            {/* Type filter */}
            <div className="flex gap-1.5 flex-wrap">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => { setFilterType(t); setPage(1); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    filterType === t ? 'bg-[#7B61FF] text-white' : 'text-[#A0A3BD] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Status filter */}
            <div className="flex gap-1.5 flex-wrap">
              {statuses.map((s) => (
                <button
                  key={s}
                  onClick={() => { setFilterStatus(s); setPage(1); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    filterStatus === s ? 'bg-[#4D9EFF] text-white' : 'text-[#A0A3BD] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* View toggle */}
            <div className="flex border border-[rgba(255,255,255,0.1)] rounded-xl overflow-hidden">
              {[['grid', '⊞'], ['table', '☰']].map(([v, icon]) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-3 py-2 text-sm transition-all ${view === v ? 'bg-[#7B61FF] text-white' : 'text-[#A0A3BD] hover:bg-white/5'}`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Results */}
        {filtered.length === 0 ? (
          <EmptyState
            icon="🏠"
            title="No properties found"
            description="Try adjusting your search or filters."
          />
        ) : view === 'grid' ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
              {paginated.map((prop) => (
                <GlassCard key={prop.id} hover className="p-5 group cursor-pointer" onClick={() => navigate(`/properties/${prop.id}`)}>
                  {/* Color type strip */}
                  <div className="h-1 rounded-full mb-4" style={{ background: 'linear-gradient(135deg, #6C63FF, #4D9EFF)' }} />

                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-white group-hover:text-[#7B61FF] transition-colors text-sm">{prop.title}</h3>
                      <p className="text-xs text-[#A0A3BD] mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {prop.address.split(',').slice(0, 2).join(',')}
                      </p>
                    </div>
                    {statusBadge(prop.status)}
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-[#7B61FF]/5 rounded-lg p-2">
                      <p className="text-xs text-[#A0A3BD]">Area</p>
                      <p className="text-sm font-semibold text-white">{prop.area}</p>
                    </div>
                    <div className="bg-[#4D9EFF]/5 rounded-lg p-2">
                      <p className="text-xs text-[#A0A3BD]">Type</p>
                      <p className="text-sm font-semibold text-white">{prop.type}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#A0A3BD]">Owner</p>
                      <p className="text-sm font-semibold text-white">{prop.owner}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#A0A3BD]">Value</p>
                      <p className="text-sm font-bold gradient-text">{prop.price}</p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[rgba(255,255,255,0.06)] flex items-center gap-2 text-xs text-[#A0A3BD]">
                    <span className="font-mono text-[#7B61FF]/70">{prop.id}</span>
                    <span>•</span>
                    <span>{prop.documents} docs</span>
                    <span>•</span>
                    <span>{prop.transactions} txns</span>
                    <ChevronRight className="w-3 h-3 ml-auto text-[#7B61FF] group-hover:translate-x-1 transition-transform" />
                  </div>
                </GlassCard>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <GradientButton variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</GradientButton>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setPage(i + 1)}
                    className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${page === i + 1 ? 'bg-[#7B61FF] text-white' : 'text-[#A0A3BD] hover:bg-white/5'}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <GradientButton variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next →</GradientButton>
              </div>
            )}
          </>
        ) : (
          <GlassCard className="p-6">
            <DataTable columns={tableColumns} data={filtered} />
          </GlassCard>
        )}
      </div>
    </div>
  );
}
