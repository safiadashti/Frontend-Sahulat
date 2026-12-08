
const colors = {
  Requested: 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/40',
  Accepted: 'bg-[#1F1F1F] text-white border border-[#D4AF37]/40',
  'On the way': 'bg-[#1F1F1F] text-[#D4AF37] border border-[#D4AF37]/50',
  'In Progress': 'bg-[#D4AF37] text-[#111111]',
  Completed: 'bg-[#D4AF37] text-[#111111]',
  Cancelled: 'bg-[#1F1F1F] text-white border border-white/20',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${colors[status] || 'bg-[#1F1F1F] text-white'}`}>
      {status}
    </span>
  );
}

export function VerifiedBadge({ small }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/15 font-semibold text-[#D4AF37] border border-[#D4AF37]/40 ${small ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'}`}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l2.4 2.1 3.2-.3 1 3 2.7 1.8-1 3.1 1 3.1-2.7 1.8-1 3-3.2-.3L12 22l-2.4-2.1-3.2.3-1-3-2.7-1.8 1-3.1-1-3.1 2.7-1.8 1-3 3.2-.3L12 2zm-1.2 13.6l5-5-1.4-1.4-3.6 3.6-1.6-1.6-1.4 1.4 3 3z"/>
      </svg>
      Verified
    </span>
  );
}

export const STEPS = ['Requested', 'Accepted', 'On the way', 'In Progress', 'Completed'];

export function Stepper({ status }) {
  if (status === 'Cancelled') {
    return (
      <div className="rounded-xl border border-[#D4AF37]/30 bg-[#1F1F1F] p-3 text-sm font-medium text-[#D4AF37]">
        This booking was cancelled.
      </div>
    );
  }

  const idx = STEPS.indexOf(status);

  return (
    <div className="flex items-center">
      {STEPS.map((s, i) => (
        <div key={s} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center">
            <div className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${
              i <= idx
                ? 'bg-[#D4AF37] text-[#111111]'
                : 'bg-[#1F1F1F] text-white border border-[#D4AF37]/30'
            }`}>
              {i < idx ? '✓' : i + 1}
            </div>

            <div className={`mt-1 w-16 text-center text-[10px] leading-tight ${
              i <= idx ? 'font-semibold text-[#D4AF37]' : 'text-slate-400'
            }`}>
              {s}
            </div>
          </div>

          {i < STEPS.length - 1 && (
            <div className={`mx-1 mb-5 h-1 flex-1 rounded ${
              i < idx ? 'bg-[#D4AF37]' : 'bg-[#1F1F1F]'
            }`} />
          )}
        </div>
      ))}
    </div>
  );
}
