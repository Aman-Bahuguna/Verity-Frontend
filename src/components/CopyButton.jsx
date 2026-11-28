import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied!",
  compact = false,
  className = "",
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    const text = String(value ?? "");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
      className={`no-print group relative inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-background/90 text-[11px] font-medium text-muted-foreground transition-[background-color,border-color,color,transform] duration-150 hover:border-primary/50 hover:bg-secondary hover:text-foreground active:scale-[0.96] ${
        compact ? "min-h-8 min-w-8 px-2.5 py-1" : "min-h-9 px-3 py-1.5"
      } ${className}`}
    >
      <span className="relative inline-flex size-3.5 items-center justify-center">
        <Copy
          size={13}
          aria-hidden="true"
          className={`transition-[opacity,transform,filter] duration-200 ease-[cubic-bezier(0.2,0,0,1)] ${
            copied ? "scale-25 opacity-0 blur-[3px]" : "scale-100 opacity-100 blur-0"
          }`}
        />
        <Check
          size={13}
          aria-hidden="true"
          className={`absolute text-emerald-700 transition-[opacity,transform,filter] duration-200 ease-[cubic-bezier(0.2,0,0,1)] dark:text-emerald-300 ${
            copied ? "scale-100 opacity-100 blur-0" : "scale-25 opacity-0 blur-[3px]"
          }`}
        />
      </span>
      {!compact && <span>{copied ? copiedLabel : label}</span>}
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-foreground px-2.5 py-1 text-[10px] font-medium text-background shadow-sm transition-[opacity,transform] duration-150 ${
          copied ? "translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
        }`}
      >
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
}
