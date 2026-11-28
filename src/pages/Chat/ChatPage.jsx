import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loader2, PanelLeft } from "lucide-react";
import { Alert, useToast } from "../../components";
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
import { SourceScopeBar } from "./components/SourceScopeBar";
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

  useEffect(() => {
    document.title = "Academic Query Assistant · Verity";
    dispatch(loadLibraryFiles());
    dispatch(loadFileChats({ scope: "all" }));
    dispatch(resetActiveChat());
  }, [dispatch]);

  const messages = activeChat?.messages || [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, sending]);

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

  function handleSendQuestion(question) {
    if (sourceMode === "files" && !selectedFileId) {
      toast({
        variant: "warning",
        title: "Choose a course file",
        message: "Select an uploaded document above, or switch to Reliable Web Proofs.",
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
    <div className="flex h-svh flex-col bg-background text-foreground">
      <WorkspaceHeader />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <div className="hidden w-[290px] shrink-0 lg:block">
          <ChatSidebar
            threads={threads}
            activeChatId={activeChat?._id}
            onNewInquiry={handleNewInquiry}
            onSelectThread={handleSelectThread}
            onDeleteThread={(id) => dispatch(removeChatThread(id))}
          />
        </div>

        {sidebarOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div className="w-[290px] max-w-[85vw]">
              <ChatSidebar
                threads={threads}
                activeChatId={activeChat?._id}
                onNewInquiry={handleNewInquiry}
                onSelectThread={handleSelectThread}
                onDeleteThread={(id) => dispatch(removeChatThread(id))}
              />
            </div>
            <button
              type="button"
              aria-label="Close history drawer"
              onClick={() => setSidebarOpen(false)}
              className="flex-1 bg-foreground/30 backdrop-blur-xs"
            />
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs font-medium"
            >
              <PanelLeft size={14} />
              History ({threads.length})
            </button>
          </div>

          <SourceScopeBar
            sourceMode={sourceMode}
            onChangeSourceMode={setSourceMode}
            readyFiles={readyFiles}
            selectedFileId={selectedFileId}
            onChangeSelectedFileId={setSelectedFileId}
          />

          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
            <div className="mx-auto max-w-4xl space-y-6">
              {messages.length === 0 ? (
                <EmptyChatHero onPickSample={handleSendQuestion} disabled={sending} />
              ) : (
                messages.map((msg, idx) => (
                  <ChatMessageItem key={msg._id || idx} message={msg} />
                ))
              )}

              {sending && (
                <div className="flex items-center gap-2.5 rounded-sm border border-border bg-card px-4 py-3 text-xs text-muted-foreground">
                  <Loader2 size={15} className="animate-spin text-primary" />
                  Querying Stack Overflow, peer-reviewed papers, and academic references for verified proofs…
                </div>
              )}

              {error && <Alert variant="error">{error}</Alert>}
              <div ref={bottomRef} />
            </div>
          </div>

          <ChatComposer
            sending={sending}
            sourceMode={sourceMode}
            onSend={handleSendQuestion}
          />
        </div>
      </div>
    </div>
  );
}
