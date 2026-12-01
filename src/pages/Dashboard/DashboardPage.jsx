import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { Alert, ConfirmDialog, useToast } from "../../components";
import { WorkspaceHeader } from "../../components/layout/WorkspaceHeader";
import {
  loadLibraryFiles,
  removeStudyFile,
  retryStudyFile,
  uploadStudyMaterial,
} from "../../store/slices/librarySlice";
import { LibraryStatsBar } from "./components/LibraryStatsBar";
import { UploadDropzone } from "./components/UploadDropzone";
import { FileCard } from "./components/FileCard";
import { EmptyLibraryState } from "./components/EmptyLibraryState";

const ACTIVE_PROCESSING_STATES = new Set(["uploaded", "processing", "analyzing"]);

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { files, loading, uploading, error } = useSelector((state) => state.library);
  const { user } = useSelector((state) => state.auth);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    document.title = "Study Library · Verity";
    dispatch(loadLibraryFiles());
  }, [dispatch]);

  const hasProcessing = files.some((f) => ACTIVE_PROCESSING_STATES.has(f.status));

  useEffect(() => {
    if (!hasProcessing) return undefined;
    const timer = window.setInterval(() => {
      dispatch(loadLibraryFiles());
    }, 2200);
    return () => window.clearInterval(timer);
  }, [dispatch, hasProcessing]);

  async function handleUpload(file, onProgress) {
    const action = await dispatch(uploadStudyMaterial({ file, onProgress }));
    if (uploadStudyMaterial.fulfilled.match(action)) {
      toast({
        variant: "success",
        title: "Material uploaded",
        message: `${file.name} is being converted to Markdown and analyzed.`,
      });
    } else {
      toast({
        variant: "error",
        title: "Upload blocked",
        message: action.payload || "Could not upload file.",
      });
    }
  }

  async function handleRetry(fileId) {
    const action = await dispatch(retryStudyFile(fileId));
    if (retryStudyFile.fulfilled.match(action)) {
      toast({
        variant: "info",
        title: "Re-indexing started",
        message: "Verity is re-running Markdown conversion and topic analysis.",
      });
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    const action = await dispatch(removeStudyFile(deleteTarget._id));
    setDeleting(false);
    setDeleteTarget(null);
    if (removeStudyFile.fulfilled.match(action)) {
      toast({
        variant: "info",
        title: "Material removed",
        message: "File, cards, chats, and stored vectors were permanently deleted.",
      });
    }
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <WorkspaceHeader />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 focus:outline-none sm:space-y-9 sm:px-10 sm:py-9 lg:px-14"
      >
        <section className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:pb-7 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-muted-foreground">
              THE VERITY STUDY LIBRARY
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.15rem,4vw,3.6rem)] leading-[1.05] sm:mt-3">
              Welcome, {user?.name?.split(" ")[0] || "Scholar"}.
            </h1>
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:items-start md:items-end">
            <Link
              to="/chat"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-5 py-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground sm:py-2.5"
            >
              <MessageSquareText size={14} />
              Open Academic Proof Chat
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <p className="max-w-md text-xs leading-6 text-muted-foreground md:text-right">
              Built for every field of study—resolve doubts across Medicine, Sciences, Commerce,
              Humanities, Law, and Engineering with full source proof.
            </p>
          </div>
        </section>

        <LibraryStatsBar files={files} />

        <UploadDropzone uploading={uploading} onUploadFile={handleUpload} />

        {error && <Alert variant="error">{error}</Alert>}

        <section aria-label="Uploaded coursework">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-2xl sm:text-3xl">Your Course Materials</h2>
            <span className="text-xs text-muted-foreground">
              {files.length} {files.length === 1 ? "document" : "documents"}
            </span>
          </div>

          {loading && files.length === 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-64 animate-pulse rounded-sm border border-border bg-card p-6" />
              ))}
            </div>
          ) : files.length === 0 ? (
            <EmptyLibraryState />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {files.map((file) => (
                <FileCard
                  key={file._id}
                  file={file}
                  onRetry={handleRetry}
                  onRequestDelete={setDeleteTarget}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        pending={deleting}
        destructive
        confirmLabel="Delete permanently"
        title="Remove study material?"
        description={
          deleteTarget
            ? `Deleting "${deleteTarget.originalName}" permanently removes the file, its Markdown index, study cards, doubt chats, and vector embeddings.`
            : ""
        }
      />
    </div>
  );
}
