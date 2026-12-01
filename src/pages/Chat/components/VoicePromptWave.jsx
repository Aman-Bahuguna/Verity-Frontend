import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Loader2, Sparkles, X } from "lucide-react";

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function VoicePromptWave({
  voiceState,
  levels,
  elapsedSec,
  energy,
  onCancel,
  onStopAndTranscribe,
}) {
  const reduceMotion = useReducedMotion();
  const isRecording = voiceState === "recording";
  const isTranscribing = voiceState === "transcribing";
  const visible = isRecording || isTranscribing;

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="voice-prompt-wave"
          initial={{ opacity: 0, height: 0, y: 6 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: 4 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="mx-auto mb-2.5 flex max-w-4xl items-center justify-between gap-3 rounded-sm border border-border bg-background/95 px-3.5 py-2.5 shadow-xs backdrop-blur-xs">
            {/* Left: Studio REC indicator with live sonar rings */}
            <div className="flex shrink-0 items-center gap-2.5">
              {isRecording ? (
                <div className="relative flex h-7 w-7 items-center justify-center">
                  {!reduceMotion && (
                    <>
                      <motion.span
                        className="absolute inset-0 rounded-full bg-signal/25"
                        animate={{
                          scale: [1, 1.35 + energy * 0.45, 1],
                          opacity: [0.65, 0.15, 0.65],
                        }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.span
                        className="absolute inset-1 rounded-full bg-signal/35"
                        animate={{
                          scale: [1, 1.18 + energy * 0.25, 1],
                          opacity: [0.85, 0.3, 0.85],
                        }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </>
                  )}
                  <span className="relative h-2.5 w-2.5 rounded-full bg-signal shadow-[0_0_8px_var(--signal)]" />
                </div>
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/12 text-primary">
                  <Loader2 size={14} className="animate-spin" />
                </div>
              )}

              <div className="leading-tight">
                <p className="text-[11px] font-semibold tracking-wide text-foreground">
                  {isRecording ? "Listening to prompt…" : "Transcribing via ML…"}
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  {isRecording ? `REC ${formatDuration(elapsedSec)}` : "Converting speech to text"}
                </p>
              </div>
            </div>

            {/* Center: Live mirrored acoustic equalizer */}
            <div
              aria-hidden="true"
              className="flex h-9 min-w-0 flex-1 items-center justify-center gap-[3px] px-2"
            >
              {isRecording ? (
                levels.map((lvl, idx) => {
                  const pct = reduceMotion ? 32 : Math.max(14, Math.min(100, Math.round(lvl * 100)));
                  const isHot = lvl > 0.55;
                  return (
                    <motion.span
                      key={idx}
                      animate={{ height: `${pct}%` }}
                      transition={{ duration: 0.08, ease: "easeOut" }}
                      style={{
                        background: isHot
                          ? "linear-gradient(180deg, var(--signal) 0%, var(--primary) 100%)"
                          : "linear-gradient(180deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 45%, transparent) 100%)",
                      }}
                      className="w-[3px] rounded-full opacity-90"
                    />
                  );
                })
              ) : (
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      className="h-4 w-1 rounded-full bg-primary/80"
                      animate={
                        reduceMotion
                          ? undefined
                          : { scaleY: [0.4, 1.35, 0.4], opacity: [0.45, 1, 0.45] }
                      }
                      transition={{
                        duration: 0.85,
                        repeat: Infinity,
                        delay: i * 0.11,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                  <span className="ml-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary">
                    <Sparkles size={12} />
                    Refining transcript
                  </span>
                </div>
              )}
            </div>

            {/* Right: Cancel & Confirm/Transcribe controls */}
            {isRecording && (
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={onCancel}
                  aria-label="Discard voice recording"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  <X size={14} />
                </button>
                <button
                  type="button"
                  onClick={onStopAndTranscribe}
                  aria-label="Stop and transcribe voice prompt"
                  className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1.5 text-[11px] font-semibold text-white shadow-xs transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Check size={13} />
                  Add Prompt
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
