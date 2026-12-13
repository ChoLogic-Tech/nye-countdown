export default function CountdownUnit({ value, label, isUrgent }) {
  return (
    <div
      className="flex flex-col items-center"
      style={{ flex: '0 0 148px', width: '148px' }}
    >
      <div
        className={`relative w-full flex items-center justify-center bg-slate-950/85 backdrop-blur-xl border transition-all duration-300 shadow-[0_18px_40px_rgba(0,0,0,0.75)] ${
          isUrgent
            ? 'border-cyan-300 shadow-[0_0_32px_rgba(34,211,238,0.45)] scale-105'
            : 'border-white/20 hover:border-cyan-300/60 hover:-translate-y-1'
        }`}
        style={{
          height: '160px',
          borderRadius: '24px',
        }}
      >
        <div className="absolute inset-x-5 top-0 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />
        <div className="absolute inset-x-3 top-1/2 h-[1px] bg-white/10 pointer-events-none" />
        <span className="font-mono text-6xl font-extrabold tracking-tight text-[#FFFDF7] select-none [text-shadow:0_2px_14px_rgba(0,0,0,0.95)]">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span
        className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#FFFDF7] [text-shadow:0_2px_10px_rgba(0,0,0,1),0_0_16px_rgba(6,13,26,0.95)]"
        style={{ marginTop: '12px' }}
      >
        {label}
      </span>
    </div>
  );
}