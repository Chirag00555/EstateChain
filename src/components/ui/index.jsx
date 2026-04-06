import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * GradientButton - primary CTA with gradient + shine effect
 */
export function GradientButton({ children, onClick, disabled, loading, size = 'md', variant = 'primary', className = '', type = 'button', ...props }) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
    xl: 'px-10 py-5 text-lg',
  };
  const variants = {
    primary: 'btn-gradient',
    outline: 'border border-[#7B61FF] text-[#7B61FF] bg-transparent hover:bg-[#7B61FF]/10 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5',
    ghost: 'text-[#A0A3BD] hover:text-white bg-transparent hover:bg-white/5 rounded-xl font-semibold transition-all duration-300',
    danger: 'bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(255,75,110,0.4)]',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${variants[variant]} ${sizes[size]} ${className} inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}

/**
 * GlassCard - glassmorphism container
 */
export function GlassCard({ children, className = '', hover = false, glow = false, onClick, ...props }) {
  return (
    <div
      onClick={onClick}
      className={`glass-card ${hover ? 'hover-glow cursor-pointer' : ''} ${glow ? 'glow-purple' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * InputField - dark input with glow on focus
 */
export function InputField({ label, id, error, prefix, suffix, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-[#A0A3BD]">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-[#A0A3BD]">{prefix}</span>
        )}
        <input
          id={id}
          className={`
            w-full bg-[#05010A] border border-[rgba(255,255,255,0.08)] rounded-xl text-white
            placeholder-[#A0A3BD]/50 input-glow transition-all duration-200
            ${prefix ? 'pl-10' : 'px-4'} ${suffix ? 'pr-10' : 'px-4'} py-3 text-sm
            ${error ? 'border-[#FF4B6E] shadow-[0_0_0_3px_rgba(255,75,110,0.15)]' : ''}
            ${className}
          `}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3 text-[#A0A3BD]">{suffix}</span>
        )}
      </div>
      {error && <p className="text-xs text-[#FF4B6E] mt-0.5">{error}</p>}
    </div>
  );
}

/**
 * SelectField - styled select dropdown
 */
export function SelectField({ label, id, error, options = [], className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-[#A0A3BD]">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`
          w-full bg-[#05010A] border border-[rgba(255,255,255,0.08)] rounded-xl text-white
          px-4 py-3 text-sm input-glow transition-all duration-200 cursor-pointer
          ${error ? 'border-[#FF4B6E]' : ''}
          ${className}
        `}
        style={{ colorScheme: 'dark' }}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-[#11122A]">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-[#FF4B6E] mt-0.5">{error}</p>}
    </div>
  );
}

/**
 * Modal - glassmorphic overlay modal
 */
export function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  if (!isOpen) return null;
  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-2xl', full: 'max-w-4xl' };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className={`relative glass-card border border-[rgba(255,255,255,0.12)] w-full ${sizes[size]} animate-bounce-in`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-[rgba(255,255,255,0.08)]">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="text-[#A0A3BD] hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10"
          >
            ✕
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

/**
 * Loader - animated spinner with glow
 */
export function Loader({ size = 'md', label = 'Loading...' }) {
  const sizes = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-16 h-16' };
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`${sizes[size]} rounded-full border-2 border-[rgba(123,97,255,0.2)] border-t-[#7B61FF] animate-spin glow-purple`} />
      {label && <p className="text-sm text-[#A0A3BD] animate-pulse">{label}</p>}
    </div>
  );
}

/**
 * FullPageLoader
 */
export function FullPageLoader() {
  return (
    <div className="fixed inset-0 bg-[#05010A] flex items-center justify-center z-50">
      <div className="text-center">
        <div className="w-16 h-16 rounded-full border-2 border-[rgba(123,97,255,0.2)] border-t-[#7B61FF] animate-spin mx-auto mb-4 glow-purple" />
        <p className="text-[#A0A3BD] text-sm">Loading LandChain...</p>
      </div>
    </div>
  );
}

/**
 * Badge - status badge component
 */
export function Badge({ children, variant = 'purple' }) {
  const variants = {
    success: 'badge badge-success',
    danger: 'badge badge-danger',
    warning: 'badge badge-warning',
    purple: 'badge badge-purple',
    blue: 'badge badge-blue',
  };
  return <span className={variants[variant]}>{children}</span>;
}

/**
 * StatCard - dashboard stat card with icon
 */
export function StatCard({ icon, label, value, change, changeType = 'up', color = 'purple' }) {
  const colors = {
    purple: { bg: 'rgba(123,97,255,0.1)', border: 'rgba(123,97,255,0.2)', text: '#7B61FF' },
    blue: { bg: 'rgba(77,158,255,0.1)', border: 'rgba(77,158,255,0.2)', text: '#4D9EFF' },
    success: { bg: 'rgba(0,214,143,0.1)', border: 'rgba(0,214,143,0.2)', text: '#00D68F' },
    danger: { bg: 'rgba(255,75,110,0.1)', border: 'rgba(255,75,110,0.2)', text: '#FF4B6E' },
    warning: { bg: 'rgba(255,170,0,0.1)', border: 'rgba(255,170,0,0.2)', text: '#FFAA00' },
  };
  const c = colors[color];
  return (
    <GlassCard hover className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
          style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
        >
          {icon}
        </div>
        {change && (
          <span className={`text-xs font-semibold ${changeType === 'up' ? 'text-[#00D68F]' : 'text-[#FF4B6E]'}`}>
            {changeType === 'up' ? '↑' : '↓'} {change}
          </span>
        )}
      </div>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      <p className="text-sm text-[#A0A3BD]">{label}</p>
    </GlassCard>
  );
}

/**
 * EmptyState
 */
export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4 opacity-50">{icon || '📭'}</div>
      <h3 className="text-lg font-semibold text-white mb-2">{title || 'Nothing here yet'}</h3>
      <p className="text-sm text-[#A0A3BD] mb-6 max-w-xs">{description}</p>
      {action}
    </div>
  );
}

/**
 * SectionHeader
 */
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
        {subtitle && <p className="text-sm text-[#A0A3BD] mt-1">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

/**
 * DataTable - sortable, searchable table
 */
export function DataTable({ columns, data, loading, emptyMessage = 'No data found' }) {
  const [sortKey, setSortKey] = React.useState(null);
  const [sortDir, setSortDir] = React.useState('asc');

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey || !data) return data || [];
    return [...data].sort((a, b) => {
      const av = a[sortKey]; const bv = b[sortKey];
      if (sortDir === 'asc') return String(av).localeCompare(String(bv));
      return String(bv).localeCompare(String(av));
    });
  }, [data, sortKey, sortDir]);

  if (loading) return <div className="py-12 flex justify-center"><Loader /></div>;

  return (
    <div className="overflow-x-auto rounded-xl border border-[rgba(255,255,255,0.08)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[rgba(255,255,255,0.08)]">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable && handleSort(col.key)}
                className={`px-4 py-3 text-left text-xs font-semibold text-[#A0A3BD] uppercase tracking-wider
                  ${col.sortable ? 'cursor-pointer hover:text-white select-none' : ''}
                `}
              >
                {col.label}
                {col.sortable && sortKey === col.key && (
                  <span className="ml-1 text-[#7B61FF]">{sortDir === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-12 text-[#A0A3BD]">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((row, i) => (
              <tr
                key={i}
                className="border-b border-[rgba(255,255,255,0.04)] hover:bg-white/[0.02] transition-colors"
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-white whitespace-nowrap">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/**
 * StepIndicator - multi-step form progress
 */
export function StepIndicator({ steps, currentStep }) {
  return (
    <div className="flex items-center w-full mb-8">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300
                ${i < currentStep ? 'bg-[#7B61FF] border-[#7B61FF] text-white' : ''}
                ${i === currentStep ? 'border-[#7B61FF] text-[#7B61FF] bg-[#7B61FF]/10' : ''}
                ${i > currentStep ? 'border-[rgba(255,255,255,0.15)] text-[#A0A3BD]' : ''}
              `}
            >
              {i < currentStep ? '✓' : i + 1}
            </div>
            <span className={`text-xs mt-1.5 font-medium ${i === currentStep ? 'text-[#7B61FF]' : 'text-[#A0A3BD]'}`}>
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`step-connector ${i < currentStep ? 'active' : ''}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
