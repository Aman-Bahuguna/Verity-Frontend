import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import { Alert, ConfirmDialog, useToast } from "../../components";
import { WorkspaceHeader } from "../../components/layout/WorkspaceHeader";
import {
  beginStudySession,
  clearStudyWorkspace,
  loadStudyFileDetails,
  selectTopicCards,
  updateCardLearnedState,
} from "../../store/slices/studySlice";
import {
  askGroundedQuestion,
  clearChatState,
  loadFileChats,
  openChatThread,
  removeChatThread,
  startNewChatThread,
} from "../../store/slices/chatSlice";
import { SubjectBanner } from "./components/SubjectBanner";
import { StudyModeSelector } from "./components/StudyModeSelector";
import { TopicSidebar } from "./components/TopicSidebar";
import { FlashcardDeck } from "./components/FlashcardDeck";
import { DoubtChatPanel } from "./components/DoubtChatPanel";

export default function StudyDeskPage() {
  const { fileId } = useParams();
  const dispatch = useDispatch();
  const { toast } = useToast();

  const { file, topics, activeTopic, cards, loadingFile, loadingCards, error } = useSelector(
    (state) => state.study
  );
  const { threads, activeChat, sending, error: chatError } = useSelector((state) => state.chat);

  const [mobileTab, setMobileTab] = useState("cards");
  const [deleteThreadId, setDeleteThreadId] = useState(null);
  const [deletingThread, setDeletingThread] = useState(false);

  useEffect(() => {
    dispatch(loadStudyFileDetails(fileId));
    dispatch(loadFileChats(fileId)).then((action) => {
      if (loadFileChats.fulfilled.match(action) && action.payload.length > 0) {
        dispatch(openChatThread(action.payload[0]._id));
      }
    });

    return () => {
      dispatch(clearStudyWorkspace());
      dispatch(clearChatState());
    };
  }, [dispatch, fileId]);

  useEffect(() => {
    if (file?.subject) {
      document.title = `${file.subject} · Verity Study Desk`;
    }
  }, [file?.subject]);

  function handleStartFromBeginning() {
    dispatch(beginStudySession({ fileId, mode: "beginning" }));
  }

  function handleSelectTopic(topicId) {
    setMobileTab("cards");
    dispatch(selectTopicCards(topicId));
  }

  async function handleToggleLearned(cardId, learned) {
    const action = await dispatch(updateCardLearnedState({ cardId, learned }));
    if (updateCardLearnedState.rejected.match(action)) {
      toast({ variant: "error", title: "Save failed", message: action.payload });
    }
  }

  function handleSendQuestion(question, sourceMode = "hybrid") {
    dispatch(
      askGroundedQuestion({
        chatId: activeChat?._id || null,
        fileId,
        sourceMode,
        question,
      })
    );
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
        title: "Doubt thread removed",
        message: "The conversation was permanently deleted.",
      });
    }
  }

  if (loadingFile || (!file && !error)) {
    return (
      <div className="min-h-svh bg-background text-foreground">
        <WorkspaceHeader />
        <div className="flex min-h-[65svh] flex-col items-center justify-center gap-3">
          <Loader2 size={26} className="animate-spin text-primary" />
          <p className="text-xs tracking-[0.14em] uppercase text-muted-foreground">
            Loading syllabus and progress…
          </p>
        </div>
      </div>
    );
  }

  if (error && !file) {
    return (
      <div className="min-h-svh bg-background text-foreground">
        <WorkspaceHeader />
        <div className="mx-auto max-w-xl px-6 py-16">
          <Alert variant="error" title="Could not open material">
            {error}
          </Alert>
          <Link
            to="/dashboard"
            className="mt-6 inline-block rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground"
          >
            Return to Study Library
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <WorkspaceHeader />
      <SubjectBanner file={file} />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-[1440px] space-y-5 px-4 py-5 focus:outline-none sm:space-y-6 sm:px-10 sm:py-7 lg:px-14"
      >
        <StudyModeSelector
          hasActiveTopic={Boolean(activeTopic)}
          loadingCards={loadingCards}
          onStartFromBeginning={handleStartFromBeginning}
          mobileTab={mobileTab}
          onChangeMobileTab={setMobileTab}
        />

        {error && <Alert variant="error">{error}</Alert>}

        <div className="grid gap-6 lg:grid-cols-[270px_1fr] xl:grid-cols-[270px_1fr_400px]">
          <TopicSidebar
            topics={topics}
            activeTopicId={activeTopic?._id}
            loadingCards={loadingCards}
            onSelectTopic={handleSelectTopic}
          />

          <div className={mobileTab === "chat" ? "hidden xl:block" : "block"}>
            <FlashcardDeck
              key={activeTopic?._id || "empty"}
              activeTopic={activeTopic}
              cards={cards}
              loadingCards={loadingCards}
              onToggleLearned={handleToggleLearned}
              onStartFromBeginning={handleStartFromBeginning}
            />
          </div>

          <div className={mobileTab === "cards" ? "hidden xl:block" : "block lg:col-start-2 xl:col-start-3"}>
            <DoubtChatPanel
              file={file}
              activeTopic={activeTopic}
              threads={threads}
              activeChat={activeChat}
              sending={sending}
              error={chatError}
              onSelectThread={(chatId) => dispatch(openChatThread(chatId))}
              onNewThread={() => dispatch(startNewChatThread({ fileId }))}
              onDeleteThread={(chatId) => setDeleteThreadId(chatId)}
              onSendQuestion={handleSendQuestion}
            />
          </div>
        </div>
      </main>

      <ConfirmDialog
        open={Boolean(deleteThreadId)}
        onClose={() => setDeleteThreadId(null)}
        onConfirm={handleConfirmDeleteThread}
        pending={deletingThread}
        destructive
        confirmLabel="Delete thread"
        title="Delete doubt conversation?"
        description="This permanently deletes the selected doubt thread and its responses."
      />
    </div>
  );
}
