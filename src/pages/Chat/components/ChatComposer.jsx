import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export function ChatComposer({ sending, sourceMode, onSend }) {
  const [value, setValue] = useState("");

  function submit() {
    const trimmed = value.trim();
    if (!trimmed || sending) return;
    setValue("");
    onSend(trimmed);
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
      <div className="mx-auto flex max-w-4xl items-end gap-3 rounded-sm border border-border bg-background px-4 py-2.5 focus-within:border-primary">
        <textarea
          rows={2}
          value={value}
          disabled={sending}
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

        <button
          type="submit"
          disabled={!value.trim() || sending}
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
        from. Press Enter to ask, Shift+Enter for a new line.
      </p>
    </form>
  );
}
