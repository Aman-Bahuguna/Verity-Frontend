import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "motion/react";
import { Loader2, PanelLeft, Plus } from "lucide-react";
import { Alert, ConfirmDialog, useToast } from "../../components";
import { WorkspaceHeader } from "../../components/layout/WorkspaceHeader";
import { loadLibraryFiles } from "../../store/slices/librarySlice";
import {
  askGroundedQuestion,
  loadFileChats,
  openChatThread,
  removeChatThread,
  resetActiveChat,
} from "../../store/slices/chatSlice";
import { ChatSidebar } from "./components/ChatSidebar";
import { EmptyChatHero } from "./components/EmptyChatHero";
import { ChatMessageItem } from "./components/ChatMessageItem";
import { ChatComposer } from "./components/ChatComposer";

export default function ChatPage() {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const bottomRef = useRef(null);

  const { files } = useSelector((state) => state.library);
  const { threads, activeChat, sending, error } = useSelector((state) => state.chat);

  const readyFiles = files.filter((f) => f.status === "ready");
  const [sourceMode, setSourceMode] = useState("web");
  const [selectedFileId, setSelectedFileId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deleteThreadId, setDeleteThreadId] = useState(null);
  const [deletingThread, setDeletingThread] = useState(false);

  useEffect(() => {
    document.title = "Academic Chat · Verity";
    dispatch(loadLibraryFiles());
    dispatch(loadFileChats({ scope: "all" }));
    dispatch(resetActiveChat());
  }, [dispatch]);

  const messages = activeChat?.messages || [];
  const isEmpty = messages.length === 0 && !sending;

  useEffect(() => {
    if (!isEmpty) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isEmpty, messages.length, sending]);

  function handleSelectThread(chatId) {
    setSidebarOpen(false);
    dispatch(openChatThread(chatId)).then((action) => {
      if (openChatThread.fulfilled.match(action)) {
        const loaded = action.payload;
        if (loaded.sourceMode) setSourceMode(loaded.sourceMode);
        setSelectedFileId(loaded.fileId || null);
      }
    });
  }

  function handleNewInquiry() {
    setSidebarOpen(false);
    dispatch(resetActiveChat());
  }

  async function handleConfirmDeleteThread() {
    if (!deleteThreadId) return;
    setDeletingThread(true);
    const action = await dispatch(removeChatThread(deleteThreadId));
    setDeletingThread(false);
    setDeleteThreadId(null);
    if (removeChatThread.fulfilled.match(action)) {
      toast({
        variant: "info",
        title: "Inquiry deleted",
        message: "The conversation thread and its messages were removed.",
      });
    }
  }

  function handleSendQuestion(question) {
    if (sourceMode === "files" && !selectedFileId) {
      toast({
        variant: "warning",
        title: "Choose a course file",
        message: "Select an uploaded document in the prompt bar, or switch to Academic web.",
      });
      return;
    }

    dispatch(
      askGroundedQuestion({
        chatId: activeChat?._id || null,
        fileId: sourceMode === "web" ? null : selectedFileId || readyFiles[0]?._id || null,
        sourceMode,
        question,
      })
    );
  }

  return (
    <div className="flex h-[100dvh] flex-col bg-background text-foreground">
      <WorkspaceHeader />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <div className="no-print hidden w-[256px] shrink-0 lg:block">
          <ChatSidebar
            threads={threads}
            activeChatId={activeChat?._id}
            onNewInquiry={handleNewInquiry}
            onSelectThread={handleSelectThread}
            onDeleteThread={(id) => setDeleteThreadId(id)}
          />
        </div>

        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <div className="no-print fixed inset-0 z-40 flex lg:hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="relative z-10 h-full w-[280px] max-w-[85vw] bg-background shadow-2xl"
              >
                <ChatSidebar
                  threads={threads}
                  activeChatId={activeChat?._id}
                  onNewInquiry={handleNewInquiry}
                  onSelectThread={handleSelectThread}
                  onDeleteThread={(id) => setDeleteThreadId(id)}
                />
              </motion.div>
              <motion.button
                type="button"
                aria-label="Close history drawer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setSidebarOpen(false)}
                className="flex-1 bg-foreground/35 backdrop-blur-xs"
              />
            </div>
          )}
        </AnimatePresence>

        <main
          id="main-content"
          tabIndex={-1}
          className="flex min-w-0 flex-1 flex-col focus:outline-none"
        >
          <div className="no-print flex items-center justify-between border-b border-border/70 px-4 py-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground"
            >
              <PanelLeft size={14} />
              History{threads.length > 0 ? ` (${threads.length})` : ""}
            </button>

            {!isEmpty && (
              <button
                type="button"
                onClick={handleNewInquiry}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground"
              >
                <Plus size={13} />
                New
              </button>
            )}
          </div>

          {isEmpty ? (
            <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
              <div className="flex min-h-full flex-col justify-center">
                <EmptyChatHero
                  sending={sending}
                  sourceMode={sourceMode}
                  onChangeSourceMode={setSourceMode}
                  readyFiles={readyFiles}
                  selectedFileId={selectedFileId}
                  onChangeSelectedFileId={setSelectedFileId}
                  onSend={handleSendQuestion}
                />
                {error && (
                  <div className="mx-auto mt-4 w-full max-w-2xl">
                    <Alert variant="error">{error}</Alert>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
                <div className="mx-auto max-w-3xl space-y-8">
                  {messages.map((msg, idx) => (
                    <ChatMessageItem key={msg._id || idx} message={msg} />
                  ))}

                  {sending && (
                    <div className="flex items-center gap-2.5 py-2 text-xs text-muted-foreground">
                      <Loader2 size={14} className="animate-spin text-primary" />
                      <span>Searching verified sources and tracing citations…</span>
                    </div>
                  )}

                  {error && <Alert variant="error">{error}</Alert>}
                  <div ref={bottomRef} />
                </div>
              </div>

              <ChatComposer
                sending={sending}
                sourceMode={sourceMode}
                onChangeSourceMode={setSourceMode}
                readyFiles={readyFiles}
                selectedFileId={selectedFileId}
                onChangeSelectedFileId={setSelectedFileId}
                onSend={handleSendQuestion}
              />
            </>
          )}
        </main>
      </div>

      <ConfirmDialog
        open={Boolean(deleteThreadId)}
        onClose={() => setDeleteThreadId(null)}
        onConfirm={handleConfirmDeleteThread}
        pending={deletingThread}
        destructive
        confirmLabel="Delete inquiry"
        title="Delete saved inquiry?"
        description="This permanently removes this academic inquiry thread and its cited responses from your history."
      />
    </div>
  );
}
