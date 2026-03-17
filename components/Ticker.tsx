// ── TICKER ────────────────────────────────────────────────────────────────────
export function Ticker() {
  const items = [
    'Life & Health Insurance','Motor Vehicle Cover','Property Insurance',
    'Business Insurance','Marine & Aviation','Professional Indemnity',
    'Group Medical Schemes','Claims Advocacy','IRA Licensed Broker',
    'Feel Better, Live Better',
  ];
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-[#1DB954]/20" style={{ background: '#0F0F0F' }}>
      <div className="flex animate-ticker whitespace-nowrap py-3">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-6 px-8 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954] shrink-0" />
            <span className="text-[11px] tracking-[2px] uppercase font-body font-500 text-white/50">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Ticker;
