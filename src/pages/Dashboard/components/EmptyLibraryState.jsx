import { BookOpenCheck } from "lucide-react";

export function EmptyLibraryState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-sm border border-border bg-card px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
        <BookOpenCheck size={24} strokeWidth={1.5} />
      </div>
      <h3 className="mt-5 font-display text-3xl">Your study desk is clear.</h3>
      <p className="mt-2 max-w-md text-xs leading-6 text-muted-foreground">
        Upload your first course PDF, PowerPoint deck, or Word handout above. Verity will map its
        subject and topics, build plain-language study cards, and answer doubts strictly from your
        pages.
      </p>
    </div>
  );
}
