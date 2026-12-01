import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, Check, Loader2, Mic, Square } from "lucide-react";
import { useToast } from "../../../components";
import { SourceScopeBar } from "./SourceScopeBar";
import { VoicePromptWave } from "./VoicePromptWave";

const BAR_COUNT = 24;
const IDLE_BARS = Array.from({ length: BAR_COUNT }, () => 0.14);

export function ChatComposer({
  sending,
  sourceMode,
  onChangeSourceMode,
  readyFiles,
  selectedFileId,
  onChangeSelectedFileId,
  onSend,
  centered = false,
}) {
  const { toast } = useToast();
  const [value, setValue] = useState("");
  const [voiceState, setVoiceState] = useState("idle"); // "idle" | "recording"
  const [levels, setLevels] = useState(IDLE_BARS);
  const [energy, setEnergy] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [voiceInjected, setVoiceInjected] = useState(false);

  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);
  const timerRef = useRef(null);
  const cancelledRef = useRef(false);
  const preRecordValueRef = useRef("");
  const finalTranscriptRef = useRef("");
  const latestTranscriptRef = useRef("");

  const cleanupAudioPipeline = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    recognitionRef.current = null;
    setLevels(IDLE_BARS);
    setEnergy(0);
  }, []);

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore cleanup abort errors
        }
      }
      cleanupAudioPipeline();
    };
  }, [cleanupAudioPipeline]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
  }, [value]);

  function submit() {
    const trimmed = value.trim();
    if (!trimmed || sending || voiceState !== "idle") return;
    setValue("");
    onSend(trimmed);
  }

  async function startRecording() {
    if (sending || voiceState !== "idle") return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        variant: "warning",
        title: "Voice input unavailable",
        message: "Browser speech-to-text requires Chrome, Edge, or Safari.",
      });
      return;
    }

    try {
      if (navigator?.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioCtxRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          analyser.smoothingTimeConstant = 0.72;
          source.connect(analyser);

          const freqData = new Uint8Array(analyser.frequencyBinCount);
          const half = BAR_COUNT / 2;

          const tick = () => {
            analyser.getByteFrequencyData(freqData);
            const halfBars = [];
            let sum = 0;
            for (let i = 0; i < half; i++) {
              const bin = freqData[Math.min(i + 1, freqData.length - 1)] / 255;
              sum += bin;
              halfBars.push(Math.max(0.14, bin));
            }
            const mirrored = [...halfBars.slice().reverse(), ...halfBars];
            setLevels(mirrored);
            setEnergy(sum / half);
            rafRef.current = requestAnimationFrame(tick);
          };
          rafRef.current = requestAnimationFrame(tick);
        }
      }

      cancelledRef.current = false;
      preRecordValueRef.current = value.trimEnd();
      finalTranscriptRef.current = "";
      latestTranscriptRef.current = "";
      setElapsedSec(0);

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = navigator.language || "en-US";
      recognitionRef.current = recognition;

      recognition.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0]?.transcript || "";
          if (event.results[i].isFinal) {
            finalTranscriptRef.current = `${finalTranscriptRef.current} ${piece}`.trim();
          } else {
            interim = `${interim} ${piece}`.trim();
          }
        }
        const spoken = [finalTranscriptRef.current, interim].filter(Boolean).join(" ").trim();
        latestTranscriptRef.current = spoken;
        const base = preRecordValueRef.current;
        const combined = base ? (spoken ? `${base} ${spoken}` : base) : spoken;
        setValue(combined.slice(0, 1000));
      };

      recognition.onerror = (event) => {
        if (event.error === "aborted" || event.error === "no-speech") return;
        const denied = event.error === "not-allowed" || event.error === "service-not-allowed";
        cancelledRef.current = true;
        toast({
          variant: denied ? "warning" : "error",
          title: denied ? "Microphone access denied" : "Speech recognition failed",
          message: denied
            ? "Allow microphone permission in your browser to dictate questions."
            : `Browser speech recognition error: ${event.error}`,
        });
      };

      recognition.onend = () => {
        const wasCancelled = cancelledRef.current;
        const transcript = (finalTranscriptRef.current || latestTranscriptRef.current).trim();
        cleanupAudioPipeline();
        setVoiceState("idle");

        if (wasCancelled) {
          setValue(preRecordValueRef.current);
          return;
        }

        if (!transcript) {
          setValue(preRecordValueRef.current);
          toast({
            variant: "info",
            title: "No speech detected",
            message: "Try speaking a bit closer to your microphone.",
          });
          return;
        }

        const base = preRecordValueRef.current;
        const combined = base ? `${base} ${transcript}` : transcript;
        setValue(combined.slice(0, 1000));
        setVoiceInjected(true);
        setTimeout(() => setVoiceInjected(false), 1500);
        requestAnimationFrame(() => textareaRef.current?.focus());
      };

      recognition.start();
      setVoiceState("recording");
      timerRef.current = setInterval(() => {
        setElapsedSec((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      cleanupAudioPipeline();
      setVoiceState("idle");
      const denied = err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError";
      toast({
        variant: "warning",
        title: denied ? "Microphone access denied" : "Could not start microphone",
        message: denied
          ? "Allow microphone permission in your browser to dictate questions."
          : err?.message || "Check your audio input device and try again.",
      });
    }
  }

  function stopAndTranscribe() {
    if (voiceState !== "recording" || !recognitionRef.current) return;
    cancelledRef.current = false;
    recognitionRef.current.stop();
  }

  function cancelRecording() {
    if (voiceState !== "recording" || !recognitionRef.current) return;
    cancelledRef.current = true;
    recognitionRef.current.abort();
  }

  const placeholderByMode = {
    web: "Ask an academic question…",
    hybrid: "Ask across your notes and verified academic sources…",
    files: "Ask strictly within your selected file…",
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className={
        centered
          ? "w-full"
          : "no-print mx-auto w-full max-w-3xl px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 sm:px-6 sm:pb-4"
      }
    >
      <VoicePromptWave
        voiceState={voiceState}
        levels={levels}
        elapsedSec={elapsedSec}
        energy={energy}
        onCancel={cancelRecording}
        onStopAndTranscribe={stopAndTranscribe}
      />

      <div
        className={`flex flex-col rounded-2xl border bg-card transition-colors duration-200 ${
          voiceInjected
            ? "border-emerald ring-2 ring-emerald/20"
            : voiceState === "recording"
            ? "border-signal/70"
            : "border-border shadow-xs focus-within:border-primary/60"
        }`}
      >
        <textarea
          ref={textareaRef}
          rows={centered ? 3 : 1}
          value={value}
          disabled={sending || voiceState === "transcribing"}
          maxLength={1000}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          aria-label="Academic question prompt"
          placeholder={placeholderByMode[sourceMode] || placeholderByMode.web}
          className="max-h-42 min-h-[44px] w-full resize-none bg-transparent px-4 pt-3.5 pb-2 text-sm leading-6 text-foreground outline-none placeholder:text-muted-foreground"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 pb-2.5 pt-1 sm:px-3">
          <SourceScopeBar
            sourceMode={sourceMode}
            onChangeSourceMode={onChangeSourceMode}
            readyFiles={readyFiles}
            selectedFileId={selectedFileId}
            onChangeSelectedFileId={onChangeSelectedFileId}
          />

          <div className="ml-auto flex items-center gap-1.5">
            <AnimatePresence>
              {voiceInjected && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="hidden items-center gap-1 rounded-full bg-emerald/12 px-2.5 py-1 text-[10px] font-semibold text-emerald sm:inline-flex"
                >
                  <Check size={11} />
                  Added
                </motion.span>
              )}
            </AnimatePresence>

            <button
              type="button"
              disabled={sending || voiceState === "transcribing"}
              onClick={voiceState === "recording" ? stopAndTranscribe : startRecording}
              aria-label={
                voiceState === "recording"
                  ? "Stop recording and transcribe"
                  : "Dictate question via speech-to-text"
              }
              title={
                voiceState === "recording"
                  ? "Stop & transcribe"
                  : "Dictate question"
              }
              className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors active:scale-[0.96] disabled:opacity-45 ${
                voiceState === "recording"
                  ? "bg-signal text-white shadow-[0_0_12px_color-mix(in_srgb,var(--signal)_45%,transparent)]"
                  : voiceState === "transcribing"
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {voiceState === "transcribing" ? (
                <Loader2 size={15} className="animate-spin" />
              ) : voiceState === "recording" ? (
                <Square size={12} className="fill-current" />
              ) : (
                <Mic size={15} />
              )}
            </button>

            <button
              type="submit"
              disabled={!value.trim() || sending || voiceState !== "idle"}
              aria-label="Ask with proof"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-[0.97] disabled:opacity-35"
            >
              {sending ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  <span>Verifying</span>
                </>
              ) : (
                <>
                  <span>Ask</span>
                  <ArrowUp size={13} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
