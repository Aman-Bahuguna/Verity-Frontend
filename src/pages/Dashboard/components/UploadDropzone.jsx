import { useRef, useState } from "react";
import { FileUp, Loader2, Sparkles } from "lucide-react";
import { InlineError } from "../../../components";

const ALLOWED_REGEX = /\.(pdf|docx|pptx|txt)$/i;
const MAX_BYTES = 20 * 1024 * 1024;

export function UploadDropzone({ uploading, onUploadFile }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [validationError, setValidationError] = useState("");

  async function processFile(file) {
    if (!file) return;
    setValidationError("");

    if (!ALLOWED_REGEX.test(file.name)) {
      setValidationError("Supported formats: PDF, DOCX, PPTX, or TXT only.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setValidationError("Each file must be 20 MB or smaller.");
      return;
    }

    setProgress(5);
    await onUploadFile(file, (pct) => setProgress(pct));
    setProgress(0);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <section
      aria-label="Upload study material"
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const dropped = e.dataTransfer.files?.[0];
        processFile(dropped);
      }}
      className={`rounded-sm border border-dashed p-5 transition-colors sm:p-8 ${
        dragging ? "border-primary bg-accent/35" : "border-border bg-card"
      }`}
    >
      <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] uppercase text-primary sm:tracking-[0.16em]">
            <Sparkles size={12} className="shrink-0" />
            Token-Optimized Ingestion Pipeline
          </p>
          <h2 className="mt-2 font-display text-2xl leading-tight sm:text-4xl">
            Add lecture notes, textbooks, or slides.
          </h2>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">
            Every uploaded PDF, PowerPoint, or Word file is verified by binary signature and
            converted into page-anchored Markdown (<code>.md</code>) so answers cite exact pages
            while using minimal tokens.
          </p>
        </div>

        <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:gap-3">
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx,.pptx,.txt"
            className="hidden"
            disabled={uploading}
            onChange={(e) => processFile(e.target.files?.[0])}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground disabled:opacity-60 sm:w-auto sm:gap-3"
          >
            {uploading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Uploading {progress > 0 ? `${progress}%` : "…"}
              </>
            ) : (
              <>
                <FileUp size={16} />
                Choose Study File
              </>
            )}
          </button>
          <span className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground">
            PDF · DOCX · PPTX · TXT (MAX 20 MB)
          </span>
        </div>
      </div>

      {validationError && (
        <div className="mt-4">
          <InlineError>{validationError}</InlineError>
        </div>
      )}
    </section>
  );
}
