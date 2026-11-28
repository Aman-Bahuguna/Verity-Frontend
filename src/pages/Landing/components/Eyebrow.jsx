/** Small uppercase section label, e.g. "Why Verity". */
export default function Eyebrow({ children, className = "" }) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${className}`}
    >
      <span className="h-px w-6 bg-current opacity-40" />
      <span>{children}</span>
    </div>
  )
}
