import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, Mic, Send, Square } from "lucide-react";
import { useToast } from "../../../components";
import { VoicePromptWave } from "./VoicePromptWave";

const BAR_COUNT = 24;
const IDLE_BARS = Array.from({ length: BAR_COUNT }, () => 0.14);

export function ChatComposer({ sending, sourceMode, onSend }) {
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
      // Optional mic stream for the live equalizer wave; also verifies mic permission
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
    web: "Ask any question in Medicine, Science, Economics, Law, Humanities, Math, or Engineering…",
    hybrid: "Ask across both your uploaded course notes and peer-reviewed academic web sources…",
    files: "Ask strictly within your selected uploaded textbook or handout…",
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="border-t border-border bg-card px-4 py-4 sm:px-7"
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
        className={`mx-auto flex max-w-4xl items-end gap-2.5 rounded-sm border bg-background px-4 py-2.5 transition-colors duration-300 ${
          voiceInjected
            ? "border-emerald ring-2 ring-emerald/20"
            : voiceState === "recording"
            ? "border-signal/70"
            : "border-border focus-within:border-primary"
        }`}
      >
        <textarea
          ref={textareaRef}
          rows={2}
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
          className="max-h-36 min-w-0 flex-1 resize-none bg-transparent py-1 text-[13px] leading-6 text-foreground outline-none placeholder:text-muted-foreground"
        />

        <AnimatePresence>
          {voiceInjected && (
            <motion.span
              initial={{ opacity: 0, scale: 0.9, y: 2 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-1.5 hidden items-center gap-1 rounded-full bg-emerald/12 px-2.5 py-1 text-[10px] font-semibold text-emerald sm:inline-flex"
            >
              <Check size={11} />
              Voice added
            </motion.span>
          )}
        </AnimatePresence>

        {/* Voice-to-Text Mic / Stop button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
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
              : "Dictate question (Speech-to-Text)"
          }
          className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors disabled:opacity-45 ${
            voiceState === "recording"
              ? "border-signal bg-signal text-white shadow-[0_0_14px_color-mix(in_srgb,var(--signal)_45%,transparent)]"
              : voiceState === "transcribing"
              ? "border-primary/40 bg-primary/10 text-primary"
              : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
          }`}
        >
          {voiceState === "transcribing" ? (
            <Loader2 size={15} className="animate-spin" />
          ) : voiceState === "recording" ? (
            <Square size={13} className="fill-current" />
          ) : (
            <Mic size={15} />
          )}
        </motion.button>

        <button
          type="submit"
          disabled={!value.trim() || sending || voiceState !== "idle"}
          aria-label="Resolve academic query"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground disabled:opacity-45"
        >
          {sending ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Verifying…
            </>
          ) : (
            <>
              Ask with Proof
              <Send size={13} />
            </>
          )}
        </button>
      </div>
      <p className="mx-auto mt-2 max-w-4xl text-center text-[10px] text-muted-foreground">
        Every response cites the exact source URL or syllabus page where the information was picked
        from. Press Enter to ask, Shift+Enter for a new line, or click the mic to dictate.
      </p>
    </form>
  );
}
