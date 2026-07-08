import { cn } from "@/lib/utils";

// User bubbles right-aligned in navy; assistant left-aligned in a white card.
export function ChatBubble({
  role,
  children,
}: {
  role: "user" | "assistant";
  children: React.ReactNode;
}) {
  const isUser = role === "user";
  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed",
          isUser
            ? "rounded-br-md bg-navy text-white"
            : "rounded-bl-md border border-border bg-surface text-navy",
        )}
      >
        {children}
      </div>
    </div>
  );
}
